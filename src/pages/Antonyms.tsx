import { ArrowLeftRight, ListChecks, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Empty, PageTitle, quantity, TopicIcon } from '../components/ui'
import type { AntonymPair } from '../data/types'
import { findAntonyms } from '../study/antonyms'
import { useStudy } from '../study/context'

export function Antonyms() {
  const { course, base } = useStudy()
  const [params, setParams] = useSearchParams()
  const group = course.antonyms.find(({ id }) => id === params.get('group'))?.id ?? ''
  const search = params.get('q') ?? ''
  const matching = findAntonyms(course.antonyms, group, search)
  const count = matching.reduce((total, item) => total + item.pairs.length, 0)
  const total = course.antonyms.reduce((total, item) => total + item.pairs.length, 0)
  const training = new URLSearchParams({ mode: 'antonyms' })
  if (group) training.set('group', group)
  if (search.trim()) training.set('q', search.trim())

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: key === 'q' })
  }

  return <>
    <Link className="subtle-link" to={base + '/dictionary'}>К словарю</Link>
    <div className="dictionary-heading">
      <PageTitle title="Словарь антонимов">
        {total ? `${quantity(total)} пар с переводом. Запоминайте противоположные слова вместе.` : 'Для этого курса словарь антонимов пока пуст.'}
      </PageTitle>
      {count > 0 && <Link className="button button-primary" to={base + '/practice?' + training}>
        <ListChecks size={18} aria-hidden="true" /> Тренировать пары
      </Link>}
    </div>
    {total > 0 && <>
      <section className="panel dictionary-filters" aria-label="Фильтры антонимов">
        <label className="search-field"><Search size={20} aria-hidden="true" />
          <input type="search" aria-label="Найти антоним или перевод" placeholder="Например, sıcak или холодный"
            value={search} onChange={(event) => filter('q', event.target.value)} />
        </label>
        <div className="topic-list" aria-label="Темы антонимов">
          <button type="button" className="chip" aria-pressed={!group} onClick={() => filter('group', '')}>Все темы</button>
          {course.antonyms.map((item) => <button type="button" className="chip" key={item.id} aria-pressed={group === item.id}
            onClick={() => filter('group', item.id)}><TopicIcon name={item.icon} size={16} />{item.title}</button>)}
        </div>
      </section>
      {count > 0 ? <>
        <p className="antonym-count" role="status">Найдено пар: {quantity(count)}</p>
        {matching.map((item) => <section key={item.id} className="antonym-group">
          <div className="section-title"><h2>{item.title}</h2></div>
          <ul className="antonym-grid">
            {item.pairs.map((pair) => <AntonymCard key={pair.id} pair={pair} language={course.id} />)}
          </ul>
        </section>)}
      </> : <Empty title="Антонимы не найдены"><p>Попробуйте другой запрос или выберите другую тему.</p></Empty>}
    </>}
  </>
}

function AntonymCard({ pair, language }: { pair: AntonymPair; language: string }) {
  return <li className="panel antonym-card">
    <div className="antonym-terms">
      <div><strong lang={language}>{pair.first.text}</strong><p>{pair.first.translation}</p></div>
      <ArrowLeftRight size={17} aria-hidden="true" />
      <div><strong lang={language}>{pair.second.text}</strong><p>{pair.second.translation}</p></div>
    </div>
    {pair.context && <p className="antonym-context">{pair.context}</p>}
  </li>
}
