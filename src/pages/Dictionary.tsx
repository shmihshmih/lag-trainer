import { useQuery } from '@tanstack/react-query'
import { Bookmark, Columns2, FolderPlus, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { wordsQuery } from '../api/queries'
import { Empty, LoadState, PageTitle, quantity, TopicIcon } from '../components/ui'
import { useStudy } from '../study/context'
import { personalPrefix, personalTopics } from '../study/personal-dictionaries'

const pageSize = 20
const parts: Record<string, string> = {
  noun: 'сущ.', adj: 'прил.', verb: 'глагол', adv: 'наречие', pron: 'местоимение', conj: 'союз',
  intj: 'междометие', num: 'числительное', particle: 'частица', postp: 'послелог', prep: 'предлог', phrase: 'фраза',
  article: 'артикль', det: 'определитель',
}
const verbLabels: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'глагол', few: 'глагола' }

export function Dictionary() {
  const { course, progress, save, base } = useStudy()
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const customTopics = personalTopics(progress.lexicon)
  const requestedTopic = params.get('topic') ?? ''
  const topic = requestedTopic.startsWith(personalPrefix) || course.topics.some((item) => item.id === requestedTopic)
    ? requestedTopic : ''
  const customNames = new Map(customTopics.map(({ id, title }) => [id, title]))
  const missingDictionary = topic.startsWith(personalPrefix) && !customNames.has(topic)
  const saved = params.get('saved') === '1'
  const requested = Math.max(1, Math.min(20_000, Math.floor(Number(params.get('page')) || 1)))
  const filters = { topic: topic || undefined, search, ids: saved ? progress.saved : undefined, limit: pageSize }
  const result = useQuery(wordsQuery(course.id, { ...filters, offset: (requested - 1) * pageSize }, progress.lexicon))
  const total = result.data?.total ?? 0
  const last = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(requested, last)
  const fallback = useQuery({ ...wordsQuery(course.id, { ...filters, offset: (page - 1) * pageSize }, progress.lexicon),
    enabled: Boolean(result.data && requested !== page) })
  const shown = requested === page || !result.data ? result : fallback

  function change(key: string, value: string, replace = false) {
    const updated = new URLSearchParams(params)
    if (value) updated.set(key, value)
    else updated.delete(key)
    if (key !== 'page') updated.delete('page')
    setParams(updated, { replace })
  }

  return <>
    <div className="dictionary-heading">
      <PageTitle title="Словарь">{course.verbCount
        ? `${quantity(course.wordCount)} частотных слов, включая ${quantity(course.verbCount)} ${verbLabels[new Intl.PluralRules('ru').select(course.verbCount)] ?? 'глаголов'}, и разговорные фразы.`
        : 'Слова и фразы вводного курса.'}</PageTitle>
      <div className="dictionary-actions">
        {course.antonyms.length > 0 && <Link className="button button-soft" to={base + '/dictionary/antonyms'}>
          <Columns2 size={18} aria-hidden="true" /> Антонимы
        </Link>}
        <Link className="button button-primary" to={base + '/dictionary/mine' + (customTopics.some((list) => list.id === topic) ? '?list=' + topic : '')}>
          <FolderPlus size={19} aria-hidden="true" /> Мои словари
        </Link>
      </div>
    </div>
    <section className="panel dictionary-filters" aria-label="Фильтры словаря">
      <div className="filter-row">
        <label className="search-field"><Search size={20} aria-hidden="true" />
          <input type="search" aria-label="Найти слово или перевод" placeholder="Найти слово или перевод" value={search}
            onChange={(event) => change('q', event.target.value, true)} />
        </label>
        <button className={saved ? 'button button-selected' : 'button button-soft'} aria-pressed={saved}
          onClick={() => change('saved', saved ? '' : '1')}><Bookmark size={18} aria-hidden="true" /> Избранное</button>
      </div>
      <div className="topic-list" aria-label="Темы">
        <button className="chip" aria-pressed={!topic} onClick={() => change('topic', '')}>Все темы</button>
        {course.topics.map((item) => <button className="chip" key={item.id} aria-pressed={topic === item.id}
          onClick={() => change('topic', item.id)}><TopicIcon name={item.icon} size={16} />{item.title}</button>)}
      </div>
      {customTopics.length > 0 && <div className="topic-list personal-topics" aria-label="Мои словари">
        {customTopics.map((item) => <button className="chip" key={item.id} aria-pressed={topic === item.id}
          onClick={() => change('topic', item.id)}><TopicIcon name={item.icon} size={16} />{item.title}</button>)}
      </div>}
    </section>
    {shown.isPending || shown.isError ? <LoadState error={shown.isError} retry={() => void shown.refetch()} /> :
      total === 0 ? <Empty title={missingDictionary ? 'Личный словарь недоступен' :
        saved && !search && !topic ? 'В избранном пока пусто' : 'Слова не найдены'}>
        <p>{missingDictionary ? 'Откройте раздел «Мои словари», чтобы выбрать существующую подборку.' :
          saved && !search && !topic ? 'Сохраняйте слова кнопкой рядом с переводом.' : 'Попробуйте изменить запрос или тему.'}</p>
      </Empty> : <>
        <div className="dictionary-results">
          <p role="status">Найдено: {quantity(total)}</p>
          <Link to={base + '/practice?mode=cards' + (saved ? '&saved=1' : '') +
            (topic ? '&topic=' + topic : '') + (search ? '&q=' + encodeURIComponent(search) : '') +
            '&page=' + page}>Тренировать эту подборку</Link>
        </div>
        <ul className="panel word-list">
          {shown.data.items.map((word) => <li key={word.id}>
            <div className="word-name"><strong lang={course.id}>{word.rank
              ? <a className="word-source" href={`https://ru.wiktionary.org/wiki/${encodeURIComponent(word.id.slice(course.id.length + 1))}`}
                title="Статья в Викисловаре" target="_blank" rel="noreferrer">{word.text}</a> : word.text}</strong>
              <span>{customNames.get(word.topic) ?? parts[word.pos] ?? ''}</span></div>
            <p>{word.translation}</p>
            <div className="word-actions">
              <button className="icon-button" aria-pressed={progress.saved.includes(word.id)}
                aria-label={`Сохранить «${word.text}»`} title="Добавить или убрать из избранного" onClick={() => save(word.id)}>
                <Bookmark size={19} fill={progress.saved.includes(word.id) ? 'currentColor' : 'none'} aria-hidden="true" />
              </button></div>
          </li>)}
        </ul>
        {last > 1 && <div className="pagination">
          <button className="button button-soft" disabled={page === 1} onClick={() => change('page', String(page - 1))}>Назад</button>
          <p>Страница {page} из {last}</p>
          <button className="button button-soft" disabled={page === last} onClick={() => change('page', String(page + 1))}>Далее</button>
        </div>}
      </>}
  </>
}
