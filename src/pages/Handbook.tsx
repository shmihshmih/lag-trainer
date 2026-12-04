import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { LoadState, PageTitle } from '../components/ui'
import type { HandbookBlock, HandbookData, HandbookTable } from '../data/handbook-model'
import { handbookLoader } from '../data/handbooks'
import { useStudy } from '../study/context'

export default function Handbook() {
  const { base, course } = useStudy()
  const load = handbookLoader(course.id)
  return load ? <LoadedHandbook base={base} language={course.id} load={load} /> : <Navigate to={base + '/grammar'} replace />
}

function LoadedHandbook({ base, language, load }: { base: string; language: string; load: () => Promise<HandbookData> }) {
  const result = useQuery({ queryKey: ['handbook', language], queryFn: load, staleTime: Infinity })
  if (result.isPending || result.isError) return <LoadState error={result.isError} retry={() => void result.refetch()} />
  return <HandbookContent base={base} language={language} data={result.data} />
}

function HandbookContent({ base, language, data }: { base: string; language: string; data: HandbookData }) {
  const { hash } = useLocation()
  const path = base + '/handbook'

  // The route is lazy-loaded, so the shell may have scrolled before the section existed.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.()
  }, [hash])

  const sections = [
    ...data.chapters.map(({ id, title }) => ({ id, title })),
    { id: 'reading', title: 'Тексты с заданиями' },
    { id: 'books', title: 'Книги по уровням' },
    { id: 'sources', title: 'Учебники и источники' },
  ]

  return <div className="handbook" id="contents">
    <PageTitle title={data.title}>
      Алфавит, грамматика A1–A2 и переход к чтению на B1. В конце каждой темы можно проверить себя.
    </PageTitle>
    <div className="handbook-layout">
      <nav className="panel handbook-toc" aria-label="Оглавление справочника">
        <h2>Оглавление</h2>
        <ul>{sections.map(({ id, title }) => <li key={id}>
          <Link to={path + '#' + id} aria-current={hash === '#' + id ? 'location' : undefined}>{title}</Link>
        </li>)}</ul>
      </nav>
      <div className="handbook-content">
        {data.chapters.map(({ id, title, level, blocks, sources, lesson }) => <section
          key={id} id={id} aria-labelledby={id + '-title'} className="panel content-panel handbook-section">
          <div className="handbook-section-head">
            <h2 id={id + '-title'}>{title}</h2><span className="pill">{level}</span>
          </div>
          {blocks.map((block, index) => <ChapterBlock key={index} block={block} language={language} conjugations={data.conjugations} />)}
          {lesson && <Link className="button button-soft" to={base + '/course/' + lesson.id}>Урок «{lesson.title}»</Link>}
          {sources && <ul aria-label="Источники раздела" className="handbook-source-list">
            {sources.map((key) => <li key={key}><SourceLink {...data.sources[key]} /></li>)}
          </ul>}
          <Link className="subtle-link handbook-back" to={path + '#contents'}>К оглавлению</Link>
        </section>)}
        <section id="reading" className="panel content-panel handbook-section" aria-labelledby="reading-title">
          <h2 id="reading-title">Тексты с заданиями</h2>
          <p>Прочитайте текст целиком. Ответьте по памяти, затем откройте перевод и ключ. Выполните короткое задание на пересказ или письмо.</p>
          {data.readings.map((reading) => <article className="handbook-reading" key={reading.title}>
            <div className="handbook-section-head"><h3 lang={language}>{reading.title}</h3><span className="pill">{reading.level}</span></div>
            {reading.paragraphs.map((paragraph) => <p lang={language} key={paragraph}>{paragraph}</p>)}
            <details className="rule">
              <summary>Слова из текста и перевод</summary>
              <dl className="handbook-glossary">
                {reading.vocabulary.map(({ text, translation }) => <div key={text}>
                  <dt lang={language}>{text}</dt><dd>{translation}</dd>
                </div>)}
              </dl>
              <p>{reading.translation}</p>
            </details>
            <SelfCheck questions={reading.questions} answers={reading.answers} />
            <p className="handbook-task">{reading.task}</p>
          </article>)}
          <Link className="subtle-link handbook-back" to={path + '#contents'}>К оглавлению</Link>
        </section>
        <section id="books" className="panel content-panel handbook-section" aria-labelledby="books-title">
          <h2 id="books-title">Книги для чтения по уровням</h2>
          <p>Начните с адаптированного рассказа, в котором получается следить за сюжетом без словаря. Заглядывайте в словарь после абзаца и сохраняйте фразы, которые пригодятся в разговоре.</p>
          <div className="handbook-book-grid">
            {data.books.map(({ level, items }) => <section className="handbook-books" key={level}>
              <h3>{level}</h3>
              <ul>{items.map(({ title, url, note }) => <li key={title}>
                <SourceLink title={title} url={url} /><p>{note}</p>
              </li>)}</ul>
            </section>)}
          </div>
          <Link className="subtle-link handbook-back" to={path + '#contents'}>К оглавлению</Link>
        </section>
        <section id="sources" className="panel content-panel handbook-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Учебники и источники</h2>
          <p>Правила изложены по-русски. Примеры, задания и тексты для чтения составлены для этого справочника.</p>
          <ul className="guide-list">
            {data.bibliography.map(({ title, url, note }) => <li key={url}>{note} <SourceLink title={title} url={url} /></li>)}
          </ul>
        </section>
        <Link className="subtle-link" to={path + '#contents'}>К оглавлению</Link>
      </div>
    </div>
  </div>
}

function SourceLink({ title, url }: { title: string; url: string }) {
  return <a href={url} target="_blank" rel="noreferrer">{title}</a>
}

function ChapterBlock({ block, language, conjugations }: {
  block: HandbookBlock; language: string; conjugations: HandbookData['conjugations']
}) {
  switch (block.kind) {
    case 'text': return <>{block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</>
    case 'heading': return <h3>{block.title}</h3>
    case 'table': return <ReferenceTable table={block.table} />
    case 'examples': return <ul className="handbook-examples">
      {block.examples.map(({ text, translation }) => <li key={text}><strong lang={language}>{text}</strong><span>{translation}</span></li>)}
    </ul>
    case 'check': return <SelfCheck questions={block.questions} answers={block.answers} />
    case 'conjugations': return <ConjugationTable language={language} data={conjugations} />
  }
}

function ReferenceTable({ table }: { table: HandbookTable }) {
  return <div className="handbook-table-wrap" role="region" aria-label={table.caption} tabIndex={0}>
    <table className="handbook-table">
      <caption>{table.caption}</caption>
      <thead><tr>{table.columns.map(({ label }, index) => <th key={index} scope="col">{label}</th>)}</tr></thead>
      <tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>
        <th scope="row" lang={table.columns[0].language}>{row[0]}</th>
        {row.slice(1).map((cell, index) => <td key={index} lang={table.columns[index + 1].language}>{cell}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

function ConjugationTable({ language, data }: { language: string; data: HandbookData['conjugations'] }) {
  const [infinitive, setInfinitive] = useState(data.verbs[0].infinitive)
  const verb = data.verbs.find((item) => item.infinitive === infinitive) ?? data.verbs[0]
  return <div className="handbook-conjugation">
    <div className="session-controls">
      <label>Глагол<select value={infinitive} onChange={(event) => setInfinitive(event.target.value)}>
        {data.verbs.map((item) => <option value={item.infinitive} key={item.infinitive}>{item.infinitive} — {item.meaning}</option>)}
      </select></label>
    </div>
    <ReferenceTable table={{
      caption: 'Утвердительные формы ' + verb.infinitive,
      columns: [{ label: 'Лицо', language }, ...data.columns.map((label) => ({ label, language }))],
      rows: data.pronouns.map((pronoun, index) => [pronoun, ...verb.forms[index]]),
    }} />
  </div>
}

function SelfCheck({ questions, answers }: { questions: string[]; answers: string[] }) {
  return <div className="handbook-check">
    <h3>Проверьте себя</h3>
    <ol>{questions.map((question) => <li key={question}>{question}</li>)}</ol>
    <details className="rule"><summary>Ответы и объяснения</summary>
      <ol>{answers.map((answer) => <li key={answer}>{answer}</li>)}</ol>
    </details>
  </div>
}
