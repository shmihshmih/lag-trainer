import { BookOpen, CheckCircle2, Clock3, MessagesSquare, PencilLine } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Empty, PageTitle, TopicIcon } from '../components/ui'
import { handbookLoader } from '../data/handbooks'
import type { Pair } from '../data/types'
import { useStudy } from '../study/context'

export function CoursePage() {
  const { course, base, progress } = useStudy()
  return <>
    <div className="dictionary-heading">
      <PageTitle title="Мой курс">{course.name}. {course.description}</PageTitle>
      {handbookLoader(course.id) && <Link className="button button-soft" to={base + '/handbook'}>Открыть справочник</Link>}
    </div>
    <div className="unit-grid">
      {course.units.map((unit) => {
        const done = unit.lessons.filter((lesson) => progress.completed.includes(lesson.id)).length
        return <section className="panel unit" key={unit.id}>
          <div className="unit-header"><span className="feature-icon sage"><TopicIcon name={unit.icon} /></span>
            <div><p className="meta">{unit.level} · {done} из {unit.lessons.length} уроков</p><h2>{unit.title}</h2></div>
          </div>
          {unit.lessons.map((lesson) => <Link className="lesson-link" to={base + '/course/' + lesson.id} key={lesson.id}>
            <span>{lesson.title}</span>{progress.completed.includes(lesson.id) ?
              <CheckCircle2 size={19} aria-label="Пройден" className="done-icon" /> : <Clock3 size={17} aria-label="Ожидает" />}
          </Link>)}
        </section>
      })}
    </div>
  </>
}

export function Examples({ lines }: { lines: Pair[] }) {
  const { course } = useStudy()
  return <ul className="example-list">
    {lines.map(({ text, translation }, index) => <li key={index}>
      <div><strong lang={course.id}>{text}</strong><p>{translation}</p></div>
    </li>)}
  </ul>
}

export function LessonPage() {
  const { lessonId } = useParams()
  const { base, course, lessons, progress } = useStudy()
  const lesson = lessons.find((item) => item.id === lessonId)
  if (!lesson) return <Empty title="Урок не найден"><Link className="button button-primary" to={base + '/course'}>К списку уроков</Link></Empty>
  const unit = course.units.find((item) => item.lessons.includes(lesson))
  const done = progress.completed.includes(lesson.id)
  return <article className="reading-width">
    <Link className="subtle-link" to={base + '/course'}>Мой курс</Link>
    <PageTitle title={lesson.title}>{lesson.goal}</PageTitle>
    <div className="lesson-meta"><span className="pill">{unit?.level} · {unit?.title}</span>
      {done && <span className="pill success">Урок пройден</span>}
    </div>
    <section className="panel content-panel"><h2><BookOpen size={23} aria-hidden="true" />{lesson.ruleTitle}</h2>
      <p>{lesson.rule}</p><Examples lines={lesson.examples} />
    </section>
    <section className="panel content-panel"><h2><MessagesSquare size={23} aria-hidden="true" />Диалог</h2>
      <Examples lines={lesson.dialogue} />
    </section>
    <section className="panel content-panel"><h2><PencilLine size={23} aria-hidden="true" />Самостоятельная практика</h2>
      <p>{lesson.task}</p>
      <div className="button-row">
        <Link className="button button-primary" to={base + '/practice?mode=grammar&lesson=' + lesson.id}>Проверить себя</Link>
        <Link className="button button-soft" to={base + '/practice?mode=reading&lesson=' + lesson.id}>Разобрать диалог</Link>
        <Link className="button button-soft" to={base + '/dictionary?topic=' + lesson.topic}>Лексика по теме</Link>
      </div>
    </section>
  </article>
}

export function GrammarPage() {
  const { course, base } = useStudy()
  return <>
    <div className="dictionary-heading">
      <PageTitle title="Грамматика">Правила, примеры и упражнения к каждому разделу.</PageTitle>
      {handbookLoader(course.id) && <Link className="button button-soft" to={base + '/handbook#tenses'}>Таблицы и правила</Link>}
    </div>
    <div className="reading-width grammar-list">
      {course.units.map((unit) => <section key={unit.id} className="panel content-panel">
        <h2>{unit.level} · {unit.title}</h2>
        {unit.lessons.map((lesson) => <details className="rule" key={lesson.id}>
          <summary>{lesson.ruleTitle}</summary>
          <p>{lesson.rule}</p>
          <Examples lines={lesson.examples.slice(0, 2)} />
          <Link className="button button-soft" to={base + '/practice?mode=grammar&lesson=' + lesson.id}>Упражнение</Link>
        </details>)}
      </section>)}
    </div>
  </>
}
