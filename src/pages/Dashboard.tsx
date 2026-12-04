import { Bookmark, BookOpen, CheckCircle2, Clock3, Layers3, PencilLine, Play, Sparkles, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import city from '../assets/istanbul.jpg'
import { Flag, ProgressBar } from '../components/ui'
import { useStudy } from '../study/context'
import { dailyGoal, dayKey } from '../study/progress'

export function Dashboard() {
  const { course, progress, base, lessons } = useStudy()
  const next = lessons.find((lesson) => !progress.completed.includes(lesson.id))
  const unit = course.units.find((item) => item.lessons.includes(next ?? lessons[0])) ?? course.units[0]
  const today = progress.days[dayKey()] ?? 0
  const completed = lessons.filter((lesson) => progress.completed.includes(lesson.id)).length
  const review = Object.values(progress.words).filter((word) => word.box >= 3).length
  const [greeting, otherPhrase] = lessons[0].examples
  const turkish = course.id === 'tr'
  const phrase = turkish ? { text: 'Günaydın!', translation: 'Доброе утро!' } : otherPhrase ?? greeting

  return <div className="dashboard">
    <section className={turkish ? 'hero hero-photo' : 'hero'} style={turkish ? { backgroundImage:
      `linear-gradient(90deg, rgba(52, 12, 27, .88), rgba(91, 24, 37, .27) 58%, transparent 100%), url("${city}")` } : undefined}>
      <div className="hero-content">
        <div className="hero-kicker"><Flag id={course.id} flag={course.flag} /><span>{course.name} · {turkish ? 'A1–A2' : 'Вводный A1'}</span></div>
        <h1 lang={course.id}>{greeting.text}</h1>
        <p>{course.name} в своём темпе. {course.description}</p>
        <Link className="button button-light" to={next ? base + '/course/' + next.id : base + '/course'}>
          <Play size={16} fill="currentColor" aria-hidden="true" />
          {next ? (completed ? 'Продолжить курс' : 'Начать обучение') : 'Открыть курс'}
        </Link>
      </div>
      {turkish && <span className="hero-location" lang="tr">İstanbul, Türkiye</span>}
    </section>

    <div className="dashboard-grid">
      <section>
        <div className="section-title"><h2>Продолжить обучение</h2><Link to={base + '/course'}>Весь курс</Link></div>
        <div className="panel resume">
          <span className="feature-icon rose"><BookOpen size={24} aria-hidden="true" /></span>
          <div className="resume-copy">
            <p className="meta">{unit.level} <span>·</span> {unit.title}</p>
            <h3>{next?.title ?? 'Все уроки пройдены'}</h3>
            <p>{next?.goal ?? 'Можно вернуться к любому уроку или повторить слова.'}</p>
            <span className="mini-meta"><Clock3 size={15} aria-hidden="true" /> {next ? '8–12 мин' : `${completed} уроков`}</span>
          </div>
          <Link className="button button-primary" to={next ? base + '/course/' + next.id : base + '/practice?mode=review'}>
            {next ? 'К уроку' : 'Повторить'}
          </Link>
        </div>
      </section>
      <section>
        <div className="section-title"><h2>Мой прогресс</h2><Link to={base + '/progress'}>Подробнее</Link></div>
        <div className="panel overview-progress">
          <div className="progress-title"><span className="feature-icon small sage"><Target size={20} aria-hidden="true" /></span>
            <div><h3>Цель на сегодня</h3><p>{today} из {dailyGoal} заданий</p></div>
            <strong>{Math.min(100, Math.round(today / dailyGoal * 100))}%</strong>
          </div>
          <ProgressBar value={Math.min(100, Math.round(today / dailyGoal * 100))} label="Цель на сегодня" />
          <div className="overview-stats">
            <span><CheckCircle2 size={16} aria-hidden="true" /> <b>{completed}/{lessons.length}</b> уроков</span>
            <span><Bookmark size={16} aria-hidden="true" /> <b>{review}</b> слов закреплено</span>
          </div>
        </div>
      </section>
      <section>
        <div className="section-title"><h2>Быстрая тренировка</h2><Link to={base + '/practice'}>Все упражнения</Link></div>
        <div className="quick-grid">
          <Link className="panel quick-card" to={base + '/practice?mode=cards'}>
            <span className="feature-icon sage"><Layers3 size={23} aria-hidden="true" /></span>
            <h3>Карточки</h3><p>Запомнить слова</p>
          </Link>
          <Link className="panel quick-card" to={base + '/practice?mode=grammar'}>
            <span className="feature-icon rose"><BookOpen size={23} aria-hidden="true" /></span>
            <h3>Грамматика</h3><p>Закрепить правила</p>
          </Link>
          <Link className="panel quick-card" to={base + '/practice?mode=writing'}>
            <span className="feature-icon gold"><PencilLine size={23} aria-hidden="true" /></span>
            <h3>Письмо</h3><p>Написать перевод</p>
          </Link>
        </div>
      </section>
      <section>
        <div className="section-title"><h2>Первая фраза</h2><Link to={base + '/dictionary'}>К словарю</Link></div>
        <div className="panel phrase-card">
          <div><span className="phrase-label"><Sparkles size={15} aria-hidden="true" /> {course.nativeName}</span>
            <h3 lang={course.id}>{phrase.text}</h3><p>{phrase.translation}</p></div>
        </div>
      </section>
    </div>
  </div>
}
