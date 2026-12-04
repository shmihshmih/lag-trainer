import { PencilLine, Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageTitle, quantity } from '../components/ui'
import type { Pair } from '../data/types'
import { useStudy } from '../study/context'
import { appendEntries, editEntry, newPersonalId, normalizeEntry, parseDictionaryImport, validateTitle,
  type PersonalDictionary, type PersonalWord } from '../study/personal-dictionaries'

const pageSize = 20
const errorText = (error: unknown) => error instanceof Error ? error.message : 'Не удалось сохранить изменения.'

export function MyDictionaries() {
  const { base, course, progress, updateDictionaries } = useStudy()
  const [params, setParams] = useSearchParams()
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const lists = progress.lexicon?.lists ?? []
  const selected = lists.find(({ id }) => id === params.get('list')) ?? lists[0]
  const path = base + '/dictionary/mine'

  async function create(event: FormEvent) {
    event.preventDefault()
    const title = normalizeEntry(name)
    const id = newPersonalId()
    setSaving(true)
    setError('')
    try {
      await updateDictionaries((current) => {
        validateTitle(title, current)
        return [...current, { id, title, words: [] }]
      })
      setName('')
      setParams({ list: id })
    } catch (error) {
      setError(errorText(error))
    } finally {
      setSaving(false)
    }
  }

  return <>
    <Link className="subtle-link" to={base + '/dictionary'}>К общему словарю</Link>
    <div className="dictionary-heading">
      <PageTitle title="Мои словари">{course.name}. Создавайте свои подборки слов и фраз для тренировок.</PageTitle>
      <Link className="button button-soft" to={base + '/guide#personal-dictionaries'}>Как добавлять слова</Link>
    </div>
    <div className="personal-layout">
      <aside className="panel content-panel personal-sidebar">
        <form className="personal-form" onSubmit={(event) => void create(event)}>
          <label>Название нового словаря<input value={name} onChange={(event) => setName(event.target.value)}
            placeholder="Например, Путешествия" maxLength={80} required /></label>
          <button className="button button-primary" disabled={saving}><Plus size={17} aria-hidden="true" /> Создать словарь</button>
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
        {lists.length > 0 && <nav aria-label="Личные словари" className="personal-list">
          {lists.map((list) => <Link key={list.id} to={path + '?list=' + list.id} aria-current={selected?.id === list.id ? 'page' : undefined}>
            <span>{list.title}</span><span className="meta" aria-label={`Записей: ${list.words.length}`}>{quantity(list.words.length)}</span>
          </Link>)}
        </nav>}
      </aside>
      {selected ? <DictionaryEditor key={selected.id} dictionary={selected}
        onRemove={() => setParams({}, { replace: true })} />
        : <section className="panel content-panel"><h2>Первый личный словарь</h2>
          <p>Дайте словарю название. Затем добавьте слово с переводом или перенесите готовый список.</p>
        </section>}
    </div>
  </>
}

function DictionaryEditor({ dictionary, onRemove }: { dictionary: PersonalDictionary; onRemove: () => void }) {
  const { base, course, updateDictionaries } = useStudy()
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [rename, setRename] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [confirm, setConfirm] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const needle = normalizeEntry(search).toLocaleLowerCase(course.locale)
  const words = dictionary.words.filter((word) => !needle ||
    [word.text, word.translation].some((text) => text.toLocaleLowerCase(course.locale).includes(needle))).reverse()
  const last = Math.max(1, Math.ceil(words.length / pageSize))
  const currentPage = Math.min(page, last)

  async function changeDictionary(change: (list: PersonalDictionary, lists: PersonalDictionary[]) => PersonalDictionary) {
    await updateDictionaries((lists) => {
      const current = lists.find(({ id }) => id === dictionary.id)
      if (!current) throw new Error('Этого словаря уже нет.')
      const next = change(current, lists)
      return next === current ? lists : lists.map((list) => list.id === current.id ? next : list)
    })
  }

  async function addWords(entries: Pair[], imported: boolean) {
    const additions = entries.map((entry) => ({ ...entry, id: newPersonalId() }))
    let added = 0
    await changeDictionary((list) => {
      const merged = appendEntries(list.words, additions, course.locale)
      added = merged.added
      return added ? { ...list, words: merged.words } : list
    })
    if (!imported && !added) throw new Error('В этом словаре уже есть такое слово или фраза.')
    setStatus(imported ? `Добавлено: ${quantity(added)}. Пропущено повторов: ${quantity(entries.length - added)}.` : 'Слово добавлено.')
    setSearch('')
    setPage(1)
  }

  async function run(action: () => Promise<void>) {
    setSaving(true)
    setError('')
    try { await action() } catch (error) { setError(errorText(error)) }
    finally { setSaving(false) }
  }

  function removeWord(id: string) {
    void run(async () => {
      await changeDictionary((list) => ({ ...list, words: list.words.filter((word) => word.id !== id) }))
      setConfirm(null)
      if (editing === id) setEditing(null)
      setStatus('Слово удалено.')
    })
  }

  return <div className="personal-editor">
    <section className="panel content-panel">
      <div className="personal-editor-title"><h2>{dictionary.title}</h2><span className="pill">Всего {quantity(dictionary.words.length)}</span></div>
      <div className="button-row">
        {dictionary.words.length > 0 && <>
          <Link className="button button-primary" to={base + '/practice?mode=cards&topic=' + dictionary.id}>Тренировать</Link>
          <Link className="button button-soft" to={base + '/dictionary?topic=' + dictionary.id}>Открыть в словаре</Link>
        </>}
        <button className="button button-soft" onClick={() => { setRename(dictionary.title); setConfirm(null); setError('') }}>
          Переименовать
        </button>
        <button className="button button-soft" onClick={() => { setConfirm(dictionary.id); setRename(null); setError('') }}>
          Удалить словарь
        </button>
      </div>
      {rename !== null && <form className="personal-form compact-form" onSubmit={(event) => {
        event.preventDefault()
        void run(async () => {
          const title = normalizeEntry(rename)
          await changeDictionary((list, lists) => {
            validateTitle(title, lists, list.id)
            return { ...list, title }
          })
          setRename(null)
          setStatus('Словарь переименован.')
        })
      }}>
        <label>Новое название<input value={rename} onChange={(event) => setRename(event.target.value)} maxLength={80} required /></label>
        <div className="button-row"><button className="button button-primary" disabled={saving}>Сохранить название</button>
          <button className="button button-soft" type="button" onClick={() => setRename(null)}>Отмена</button></div>
      </form>}
      {confirm === dictionary.id && <div className="delete-confirm">
        <p>Удалить словарь «{dictionary.title}» со всеми его словами и их расписанием повторений?</p>
        <div className="button-row">
          <button className="button button-primary" disabled={saving} onClick={() => void run(async () => {
            await updateDictionaries((lists) => lists.filter((item) => item.id !== dictionary.id))
            onRemove()
          })}>Удалить словарь и слова</button>
          <button className="button button-soft" onClick={() => setConfirm(null)}>Отмена</button>
        </div>
      </div>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div role="status" className="personal-status">{status}</div>
    </section>
    <section className="panel content-panel">
      <h2>Добавить слово</h2>
      <EntryForm onSave={(entry) => addWords([entry], false)} />
      <ImportWords onImport={(entries) => addWords(entries, true)} />
    </section>
    {dictionary.words.length > 0 && <section className="panel content-panel">
      <h2>Записи словаря</h2>
      <label className="personal-form word-search">Найти запись<input type="search" value={search} onChange={(event) => {
        setSearch(event.target.value)
        setPage(1)
      }} /></label>
      {!words.length && <p>По этому запросу ничего не найдено.</p>}
      <ul className="personal-words">
        {words.slice((currentPage - 1) * pageSize, currentPage * pageSize).map((word) => <li key={word.id}>
          <div className="personal-word-row">
            <div><strong lang={course.id}>{word.text}</strong><p>{word.translation}</p></div>
            <div className="word-actions">
              <button className="icon-button" aria-label={`Изменить «${word.text}»`} onClick={() => {
                setEditing(word.id)
                setConfirm(null)
              }}><PencilLine size={17} aria-hidden="true" /></button>
              <button className="icon-button" aria-label={`Удалить «${word.text}»`} onClick={() => {
                setConfirm(word.id)
                setEditing(null)
                setError('')
              }}><Trash2 size={17} aria-hidden="true" /></button>
            </div>
          </div>
          {editing === word.id && <EntryForm key={word.id} word={word} onCancel={() => setEditing(null)} onSave={async (entry) => {
            await changeDictionary((list) => ({ ...list, words: editEntry(list.words, { ...entry, id: word.id }, course.locale) }))
            setEditing(null)
            setStatus('Слово изменено.')
          }} />}
          {confirm === word.id && <div className="delete-confirm">
            <p>Удалить «{word.text}» из этого словаря?</p>
            <div className="button-row">
              <button className="button button-primary" disabled={saving} onClick={() => removeWord(word.id)}>Удалить слово</button>
              <button className="button button-soft" onClick={() => setConfirm(null)}>Отмена</button>
            </div>
          </div>}
        </li>)}
      </ul>
      {last > 1 && <div className="pagination">
        <button className="button button-soft" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Назад</button>
        <p>Страница {currentPage} из {last}</p>
        <button className="button button-soft" disabled={currentPage === last} onClick={() => setPage(currentPage + 1)}>Далее</button>
      </div>}
    </section>}
  </div>
}

function EntryForm({ word, onSave, onCancel }: { word?: PersonalWord; onSave: (entry: Pair) => Promise<void>; onCancel?: () => void }) {
  const [text, setText] = useState(word?.text ?? '')
  const [translation, setTranslation] = useState(word?.translation ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const entry = { text: normalizeEntry(text), translation: normalizeEntry(translation) }
      if (!entry.text || !entry.translation) throw new Error('Введите слово или фразу и перевод.')
      await onSave(entry)
      setText('')
      setTranslation('')
    } catch (error) {
      setError(errorText(error))
    } finally {
      setSaving(false)
    }
  }

  return <form className="personal-form entry-form" aria-label={word ? 'Редактировать слово' : 'Новое слово'}
    onSubmit={(event) => void submit(event)}>
    <div className="entry-fields">
      <label>Слово или фраза<input value={text} onChange={(event) => setText(event.target.value)} required /></label>
      <label>Перевод<input value={translation} onChange={(event) => setTranslation(event.target.value)} required /></label>
    </div>
    <div className="button-row">
      <button className="button button-primary" disabled={saving}>{word ? 'Сохранить слово' : 'Добавить слово'}</button>
      {onCancel && <button className="button button-soft" type="button" onClick={onCancel}>Отмена</button>}
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
  </form>
}

function ImportWords({ onImport }: { onImport: (entries: Pair[]) => Promise<void> }) {
  const [input, setInput] = useState('')
  const [fileName, setFileName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function choose(file?: File) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      setInput(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()))
      setFileName(file.name)
    } catch {
      setError('Не удалось прочитать файл. Сохраните его в UTF-8 или вставьте текст вручную.')
    } finally {
      setBusy(false)
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onImport(parseDictionaryImport(input))
      setInput('')
      setFileName('')
    } catch (error) {
      setError(errorText(error))
    } finally {
      setBusy(false)
    }
  }

  return <details className="rule import-words">
    <summary>Импортировать список</summary>
    <p>Вставьте два столбца из таблицы или выберите файл CSV, TSV или TXT в UTF-8. Одна строка содержит слово и перевод.</p>
    <form className="personal-form" onSubmit={(event) => void submit(event)}>
      <label>Файл со словами<input type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
        disabled={busy} onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          void choose(file)
        }} /></label>
      {fileName && <span className="meta">{fileName}</span>}
      <label>Список слов<textarea value={input} onChange={(event) => setInput(event.target.value)}
        rows={5} placeholder={'merhaba;привет\ngünaydın;доброе утро'} required /></label>
      <button className="button button-primary" disabled={busy}>Импортировать слова</button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  </details>
}
