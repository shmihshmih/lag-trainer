import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { readWords } from './api/graphql'
import { turkishUnits } from './data/turkish-lessons'
import { App } from './App'
import { dayKey, emptyProgress, progressKey } from './study/progress'

function open(url = '/tr') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const view = render(<QueryClientProvider client={client}><MemoryRouter initialEntries={[url]}>
    <App />
  </MemoryRouter></QueryClientProvider>)
  return { ...view, user: userEvent.setup() }
}

describe('study workflow', () => {
  it('starts on Turkish, opens the lesson, links to grammar and shows study advice', async () => {
    const { user } = open('/')
    await user.click(await screen.findByRole('link', { name: 'Начать обучение' }))
    expect(await screen.findByRole('heading', { name: 'Приветствия и знакомство' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Диалог' })).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Грамматика' }))
    await user.click(screen.getByText('Вежливое и дружеское обращение', { exact: true }))
    expect(screen.getByText(/Merhaba подходит/)).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Как учиться' }))
    expect(await screen.findByRole('heading', { name: 'План занятия' })).toBeVisible()
  })

  it('passes a quiz, records course completion and restores it on remount', async () => {
    const { user, unmount } = open('/tr/practice?mode=grammar')
    await screen.findByRole('heading', { name: 'Грамматика' })
    for (const { answer } of turkishUnits[0].lessons[0].drills) {
      await user.click(screen.getByRole('radio', { name: answer }))
      await user.click(screen.getByRole('button', { name: 'Проверить' }))
      expect(screen.getByText('Верно!')).toBeVisible()
      await user.click(screen.getByRole('button', { name: /^(Далее|Показать результат)$/ }))
    }
    expect(screen.getByRole('heading', { name: 'Урок пройден!' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Следующий урок' })).toHaveAttribute('href', '/tr/course/alphabet')
    unmount()
    open('/tr/progress')
    expect(await screen.findByText('1/24')).toBeVisible()
    expect(screen.getByText('Сегодня выполнено 4 из 5 заданий.')).toBeVisible()
    expect(screen.getByText('100%')).toBeVisible()
  })

  it('keeps a failed grammar lesson open and offers another attempt', async () => {
    const { user } = open('/tr/practice?mode=grammar&lesson=alphabet')
    await screen.findByRole('heading', { name: 'Грамматика' })
    for (const drill of turkishUnits[0].lessons[1].drills) {
      await user.click(screen.getByRole('radio', { name: drill.choices[1] }))
      await user.click(screen.getByRole('button', { name: 'Проверить' }))
      expect(screen.getByText(drill.explanation)).toBeVisible()
      await user.click(screen.getByRole('button', { name: /^(Далее|Показать результат)$/ }))
    }
    expect(screen.getByRole('heading', { name: 'Попробуйте ещё раз' })).toBeVisible()
    expect(JSON.parse(localStorage.getItem(progressKey)!).tr.completed).toEqual([])
    await user.click(screen.getByRole('button', { name: 'Повторить' }))
    expect(screen.getByText('Задание 1 из 4')).toBeVisible()
  })

  it('filters the dictionary, saves and trains a selection', async () => {
    const { user } = open('/tr/dictionary?topic=food')
    const search = await screen.findByRole('searchbox')
    await user.type(search, 'cay')
    const entry = await screen.findByText('çay', { exact: true })
    expect(entry).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Сохранить «çay»' }))
    await user.click(screen.getByRole('button', { name: 'Избранное' }))
    await user.click(await screen.findByRole('link', { name: 'Тренировать эту подборку' }))
    await user.click(await screen.findByRole('button', { name: 'Показать перевод' }))
    expect(screen.getByText('чай')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Знаю' }))
    await user.click(screen.getByRole('button', { name: 'Показать результат' }))
    expect(screen.getByRole('heading', { name: 'Тренировка завершена' })).toBeVisible()
    expect(JSON.parse(localStorage.getItem(progressKey)!).tr.words['tr-çay'].box).toBe(1)
  })

  it('keeps progress separate when switching languages', async () => {
    localStorage.setItem(progressKey, JSON.stringify({ tr: { ...emptyProgress, completed: ['greetings'] } }))
    const { user } = open()
    await user.click(await screen.findByRole('button', { name: 'Язык курса: Турецкий' }))
    await user.click(await screen.findByRole('button', { name: /Французский/ }))
    expect(await screen.findByRole('heading', { name: 'Bonjour !', level: 1 })).toBeVisible()
    const nav = screen.getByRole('navigation', { name: 'Разделы приложения' })
    await user.click(within(nav).getByRole('link', { name: 'Прогресс' }))
    expect(await screen.findByText('0/2')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Язык курса: Французский' }))
    await user.click(screen.getByRole('button', { name: /Турецкий/ }))
    expect(await screen.findByRole('heading', { name: 'Алфавит и звуки' })).toBeVisible()
  })

  it('trains a due word and removes it until the next interval', async () => {
    localStorage.setItem(progressKey, JSON.stringify({ tr: { ...emptyProgress, words: { 'tr-ev': { box: 2, due: 0 } } } }))
    const { user } = open('/tr/practice?mode=review')
    await user.click(await screen.findByRole('button', { name: 'Показать перевод' }))
    await user.click(screen.getByRole('button', { name: 'Знаю' }))
    await user.click(screen.getByRole('button', { name: 'Показать результат' }))
    await user.click(screen.getByRole('button', { name: 'Повторить' }))
    expect(await screen.findByRole('heading', { name: 'Пока нет слов к повторению' })).toBeVisible()
    expect(JSON.parse(localStorage.getItem(progressKey)!).tr).toMatchObject({
      days: { [dayKey()]: 1 }, words: { 'tr-ev': { box: 3 } },
    })
  })

  it('opens old listening links as writing and handles empty training selections', async () => {
    const { user } = open('/tr/practice?mode=listening&q=яблоко&topic=food&saved=1')
    expect(await screen.findByRole('heading', { name: 'Письмо' })).toBeVisible()
    expect(await screen.findByRole('heading', { name: 'В подборке нет слов' })).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'К словарю' }))
    expect(await screen.findByRole('heading', { name: 'Словарь' })).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Прослушать' })).not.toBeInTheDocument()
  })

  it('inserts a Turkish letter at the caret and checks the written answer', async () => {
    localStorage.setItem(progressKey, JSON.stringify({ tr: { ...emptyProgress, saved: ['tr-çay'] } }))
    const { user } = open('/tr/practice?mode=writing&saved=1')
    const input = await screen.findByRole('textbox', { name: 'Ваш ответ' }) as HTMLInputElement
    await user.type(input, 'AY')
    input.setSelectionRange(0, 0)
    await user.click(screen.getByRole('button', { name: 'ç' }))
    expect(input).toHaveValue('çAY')
    await user.click(screen.getByRole('button', { name: 'Проверить' }))
    expect(screen.getByText('Верно!')).toBeVisible()
  })

  it('opens the complete programme and follows a lesson through its vocabulary', async () => {
    const { user } = open('/tr/course')
    expect(await screen.findByRole('heading', { name: 'Связная речь' })).toBeVisible()
    await user.click(screen.getByRole('link', { name: /Заказ в кафе/ }))
    await user.click(screen.getByRole('link', { name: 'Лексика по теме' }))
    expect(await screen.findByRole('link', { name: 'çay' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Еда и кафе' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens a vocabulary session using the current dictionary page', async () => {
    const { user } = open('/tr/dictionary')
    await user.click(await screen.findByRole('button', { name: 'Далее' }))
    expect(await screen.findByText(/Страница 2 из/)).toBeVisible()
    const { items } = await readWords('tr', { offset: 20, limit: 20 })
    await user.click(screen.getByRole('link', { name: 'Тренировать эту подборку' }))
    const question = await within(await screen.findByRole('region', { name: 'Текущее упражнение' })).findByRole('heading')
    expect(items.map(({ text }) => text)).toContain(question.textContent)
  })

  it('creates a personal dictionary, adds and edits a word and exposes it in the main dictionary', async () => {
    const { user } = open('/tr/dictionary')
    await user.click(await screen.findByRole('link', { name: 'Мои словари' }))
    await user.type(screen.getByLabelText('Название нового словаря'), 'Мои поездки')
    await user.click(screen.getByRole('button', { name: 'Создать словарь' }))
    expect(await screen.findByRole('heading', { name: 'Мои поездки' })).toBeVisible()

    const form = within(screen.getByRole('form', { name: 'Новое слово' }))
    await user.type(form.getByLabelText('Слово или фраза'), 'gezi planı')
    await user.type(form.getByLabelText('Перевод'), 'план поездок')
    await user.click(form.getByRole('button', { name: 'Добавить слово' }))
    await user.click(await screen.findByRole('button', { name: 'Изменить «gezi planı»' }))
    const editor = within(screen.getByRole('form', { name: 'Редактировать слово' }))
    await user.clear(editor.getByLabelText('Перевод'))
    await user.type(editor.getByLabelText('Перевод'), 'план поездки')
    await user.click(editor.getByRole('button', { name: 'Сохранить слово' }))
    await user.click(screen.getByRole('link', { name: 'Открыть в словаре' }))
    expect(await screen.findByText('план поездки', { exact: true })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Мои поездки' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('link', { name: 'Мои словари' }))
    await user.click(screen.getByRole('link', { name: 'Как добавлять слова' }))
    expect(await screen.findByRole('heading', { name: 'Как добавлять свои слова и словари' })).toBeVisible()
  })

  it('shows antonyms together and trains the current selection', async () => {
    const { user } = open('/tr/dictionary')
    await user.click(await screen.findByRole('link', { name: 'Антонимы' }))
    await user.click(screen.getByRole('button', { name: 'Признаки и качества' }))
    await user.type(screen.getByRole('searchbox'), 'agir')
    expect(screen.getByRole('status')).toHaveTextContent('Найдено пар: 1')
    expect(screen.getByText('ağır', { exact: true })).toBeVisible()
    expect(screen.getByText('hafif', { exact: true })).toBeVisible()
    expect(screen.getByText('О весе, например о сумке.')).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Тренировать пары' }))
    expect(screen.getByRole('heading', { name: 'Тренировка антонимов' })).toBeVisible()
    const prompt = within(screen.getByRole('region', { name: 'Текущее упражнение' })).getByRole('heading').textContent
    await user.click(screen.getByRole('radio', { name: prompt === 'ağır' ? 'hafif' : 'ağır' }))
    await user.click(screen.getByRole('button', { name: 'Проверить' }))
    expect(screen.getByText('Верно!')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Показать результат' }))
    expect(screen.getByText('1 из 1')).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'К словарю антонимов' }))
    expect(screen.getByRole('searchbox')).toHaveValue('agir')
  })

  it('opens the handbook through grammar, lets the learner switch verb models and opens answer keys', async () => {
    const { user } = open('/tr/grammar')
    await user.click(await screen.findByRole('link', { name: 'Таблицы и правила' }))
    expect(await screen.findByRole('heading', { name: 'Справочник по турецкому языку' })).toBeVisible()
    const contents = within(screen.getByRole('navigation', { name: 'Оглавление справочника' }))
    expect(contents.getByRole('link', { name: 'Основные времена и формы глагола' })).toHaveAttribute('aria-current', 'location')
    await user.click(contents.getByRole('link', { name: 'Таблицы спряжения' }))
    const conjugations = within(screen.getByRole('region', { name: 'Таблицы спряжения' }))
    await user.selectOptions(conjugations.getByRole('combobox', { name: 'Глагол' }), 'okumak')
    expect(conjugations.getByRole('table', { name: 'Утвердительные формы okumak' })).toBeVisible()
    expect(conjugations.getByRole('cell', { name: /^okuyacağım$/ })).toBeVisible()
    const alphabet = within(screen.getByRole('region', { name: 'Алфавит и произношение' }))
    expect(alphabet.getByRole('table').querySelectorAll('tbody tr')).toHaveLength(29)
    expect(alphabet.getByText('I → ı, İ → i.', { exact: true })).not.toBeVisible()
    await user.click(alphabet.getByText('Ответы и объяснения', { exact: true }))
    expect(alphabet.getByText('I → ı, İ → i.', { exact: true })).toBeVisible()
  })

  it('hides the handbook for an introductory course', async () => {
    open('/fr/handbook')
    expect(await screen.findByRole('heading', { name: 'Грамматика' })).toBeVisible()
    expect(screen.queryByRole('link', { name: 'Справочник' })).not.toBeInTheDocument()
  })

  it('resumes the expanded English course after completing the original opening lesson', async () => {
    localStorage.setItem(progressKey, JSON.stringify({
      en: { ...emptyProgress, completed: ['greetings'], saved: ['en-Hello!'] },
    }))
    const { user } = open('/en')
    expect(await screen.findByRole('heading', { name: 'Hello!' })).toBeVisible()
    expect(screen.getByText('1/24')).toBeVisible()
    expect(screen.getByRole('link', { name: 'Продолжить курс' })).toHaveAttribute('href', '/en/course/alphabet')
    await user.click(screen.getByRole('link', { name: 'Учебник' }))
    expect(await screen.findByRole('heading', { name: 'Справочник по английскому языку' })).toBeVisible()
    expect(screen.getByRole('table', { name: 'Учебная таблица 12 моделей' })).toBeVisible()
    expect(screen.getByRole('link', { name: /Wonder · Penguin Readers/ })).toHaveAttribute('href',
      'https://www.penguinreaders.co.uk/ladybird-books/wonder/')
  })
})
