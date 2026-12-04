import { useQuery } from '@tanstack/react-query'
import { BookOpen, CheckCircle2, Columns2, Layers3, ListChecks, PencilLine, RefreshCw, TextQuote } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { wordsQuery } from '../api/queries'
import { Empty, LoadState, PageTitle, ProgressBar } from '../components/ui'
import type { Lesson, Word } from '../data/types'
import { useStudy } from '../study/context'
import { antonymQuestions, findAntonyms } from '../study/antonyms'
import { dueWords } from '../study/progress'
import { personalPrefix, personalTopics } from '../study/personal-dictionaries'
import { answerMatches, grammarQuestions, readingQuestions, shuffle, wordQuestions, type Mode, type Question } from '../study/quiz'

const modes = [
  { id: 'cards', title: 'Карточки', description: 'Вспомните перевод и проверьте себя.', icon: Layers3, color: 'sage' },
  { id: 'words', title: 'Выбор перевода', description: 'Выберите подходящее значение слова.', icon: ListChecks, color: 'rose' },
  { id: 'writing', title: 'Письмо', description: 'Напечатайте слово или короткую фразу.', icon: PencilLine, color: 'gold' },
  { id: 'grammar', title: 'Грамматика', description: 'Проверьте правило из выбранного урока.', icon: BookOpen, color: 'rose' },
  { id: 'reading', title: 'Чтение диалогов', description: 'Восстановите смысл короткого разговора.', icon: TextQuote, color: 'sage' },
  { id: 'review', title: 'Интервальное повторение', description: 'Вспомните слова, срок повторения которых подошёл.', icon: RefreshCw, color: 'sage' },
  { id: 'antonyms', title: 'Антонимы', description: 'Подберите противоположное слово в каждом задании.', icon: Columns2, color: 'gold' },
] as const satisfies readonly { id: Mode; title: string; description: string; icon: typeof BookOpen; color: string }[]

export function Practice() {
  const [params, setParams] = useSearchParams()
  const { base, course, progress } = useStudy()
  const requestedMode = params.get('mode')
  const availableModes = modes.filter(({ id }) => id !== 'antonyms' || course.antonyms.length > 0)
  const picked = availableModes.find(({ id }) => id === (requestedMode === 'listening' ? 'writing' : requestedMode))
  if (picked?.id === 'antonyms') return <AntonymPractice key={params.toString()} params={params} setParams={setParams} />
  if (picked) return <PracticeMode key={params.toString()} mode={picked.id} title={picked.title} params={params} setParams={setParams} />
  const due = dueWords(progress).length
  return <>
    <PageTitle title="Тренировка">Выберите упражнение на сегодня.</PageTitle>
    <div className="practice-grid">
      {availableModes.map(({ id, title, description, icon: Icon, color }) => <Link className="panel mode-card" key={id}
        to={base + '/practice?mode=' + id}>
        <span className={'feature-icon ' + color}><Icon size={24} aria-hidden="true" /></span>
        <div><h2>{title}</h2><p>{description}</p>{id === 'review' && <span className="meta">К повторению: {due}</span>}</div>
      </Link>)}
    </div>
  </>
}

function AntonymPractice({ params, setParams }: { params: URLSearchParams; setParams: (params: URLSearchParams) => void }) {
  const { base, course } = useStudy()
  const group = course.antonyms.find(({ id }) => id === params.get('group'))?.id ?? ''
  const search = params.get('q') ?? ''
  const makeQuestions = () => antonymQuestions(
    findAntonyms(course.antonyms, group, search).flatMap((item) => item.pairs), course.antonyms, course.locale,
  )
  const [questions, setQuestions] = useState(makeQuestions)
  const [round, setRound] = useState(0)
  const dictionaryParams = new URLSearchParams()
  if (group) dictionaryParams.set('group', group)
  if (search) dictionaryParams.set('q', search)
  const dictionaryPath = base + '/dictionary/antonyms' + (dictionaryParams.size ? '?' + dictionaryParams : '')

  function changeGroup(id: string) {
    const updated = new URLSearchParams({ mode: 'antonyms' })
    if (id) updated.set('group', id)
    setParams(updated)
  }

  return <section className="reading-width practice-page">
    <Link className="subtle-link" to={dictionaryPath}>К словарю антонимов</Link>
    <PageTitle title="Тренировка антонимов" />
    <div className="session-controls">
      <label>Тема<select value={group} onChange={(event) => changeGroup(event.target.value)}>
        <option value="">Все темы</option>
        {course.antonyms.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
      </select></label>
      {search && <button className="button button-soft" onClick={() => changeGroup(group)}>Сбросить поиск</button>}
    </div>
    {questions.length > 0 ? <Session key={round} mode="antonyms" questions={questions} retry={() => {
      setQuestions(makeQuestions())
      setRound((value) => value + 1)
    }} /> : <Empty title="Нет подходящих пар"><p>Выберите другую тему или сбросьте поиск.</p></Empty>}
  </section>
}

function PracticeMode({ mode, title, params, setParams }: {
  mode: Exclude<Mode, 'antonyms'>; title: string; params: URLSearchParams; setParams: (params: URLSearchParams) => void
}) {
  const { course, base, lessons, progress } = useStudy()
  const isLessonMode = mode === 'grammar' || mode === 'reading'
  const [lesson] = useState(() => lessons.find((item) => item.id === params.get('lesson')) ??
    lessons.find((item) => !progress.completed.includes(item.id)) ?? lessons[0])
  const customTopics = personalTopics(progress.lexicon)
  const requestedTopic = params.get('topic') ?? ''
  const topic = requestedTopic.startsWith(personalPrefix) || course.topics.some((item) => item.id === requestedTopic)
    ? requestedTopic : ''
  const missingDictionary = topic.startsWith(personalPrefix) && !customTopics.some(({ id }) => id === topic)
  const [round, setRound] = useState(0)
  const [reviewIds, setReviewIds] = useState(() => dueWords(progress).slice(0, 10))
  const saved = params.get('saved') === '1'
  const search = params.get('q') ?? ''
  const dictionaryPage = Math.max(0, Math.min(20_000, Math.floor(Number(params.get('page')) || 0)))
  const [start] = useState(() => {
    if (dictionaryPage) return (dictionaryPage - 1) * 20
    if (topic || saved || search || mode === 'review') return 0
    return Math.floor(Object.keys(progress.words).length / 10) * 10
  })

  function retry() {
    if (mode === 'review') setReviewIds(dueWords(progress).slice(0, 10))
    setRound((value) => value + 1)
  }

  return <section className="reading-width practice-page">
    <Link className="subtle-link" to={base + '/practice'}>Все упражнения</Link>
    <PageTitle title={title} />
    {mode !== 'review' && <div className="session-controls">
      <label>{isLessonMode ? 'Урок' : 'Тема'}
        <select value={isLessonMode ? lesson.id : topic} onChange={(event) => {
          const next = new URLSearchParams(params)
          const filter = isLessonMode ? 'lesson' : 'topic'
          next.delete('page')
          if (event.target.value) next.set(filter, event.target.value)
          else next.delete(filter)
          setParams(next)
        }}>
          {!isLessonMode && <option value="">Все темы</option>}
          {!isLessonMode && missingDictionary && <option value={topic} disabled>Личный словарь недоступен</option>}
          {isLessonMode ? lessons.map((item) => <option value={item.id} key={item.id}>{item.title}</option>) : <>
            <optgroup label="Темы курса">{course.topics.map((item) =>
              <option value={item.id} key={item.id}>{item.title}</option>)}</optgroup>
            {customTopics.length > 0 && <optgroup label="Мои словари">{customTopics.map((item) =>
              <option value={item.id} key={item.id}>{item.title}</option>)}</optgroup>}
          </>}
        </select>
      </label>
      {saved && <span className="pill">Избранное</span>}
      {search && <span className="pill">Поиск: {search}</span>}
    </div>}
    {isLessonMode
      ? <LessonSession key={lesson.id + round} mode={mode} lesson={lesson} retry={retry} />
      : <WordSession key={round + ':' + topic} mode={mode} topic={topic} search={search}
        ids={mode === 'review' ? reviewIds : saved ? progress.saved : undefined} start={start}
        round={dictionaryPage ? 0 : round} retry={retry} />}
  </section>

}

function LessonSession({ mode, lesson, retry }: { mode: 'grammar' | 'reading'; lesson: Lesson; retry: () => void }) {
  const { lessons } = useStudy()
  const [questions] = useState(() => mode === 'grammar' ? grammarQuestions(lesson)
    : readingQuestions(lesson, [...lesson.dialogue, ...lessons.flatMap((item) => item.examples.slice(0, 1))]))
  return <Session mode={mode} questions={questions} lesson={lesson} retry={retry} />
}

function WordSession({ mode, topic, search, ids, start, round, retry }: {
  mode: Mode; topic: string; search: string; ids?: string[]; start: number; round: number; retry: () => void
}) {
  const { course, base, progress } = useStudy()
  const filters = { topic: topic || undefined, search, ids }
  const first = useQuery(wordsQuery(course.id, { ...filters, limit: 20 }, progress.lexicon))
  const total = first.data?.total ?? 0
  const offset = total > 20 && mode !== 'review' ? (start + round * 20) % total : 0
  const more = useQuery({ ...wordsQuery(course.id, { ...filters, offset, limit: 20 }, progress.lexicon), enabled: offset > 0 })
  const source = offset > 0 ? more : first
  if (source.isPending || source.isError) return <LoadState error={source.isError} retry={() => void source.refetch()} />
  if (!source.data.items.length) return <Empty title={mode === 'review' ? 'Пока нет слов к повторению' : 'В подборке нет слов'}>
    <p>{mode === 'review' ? 'Слова появятся здесь после тренировки. Приложение само рассчитает, когда их повторить.' :
      'Выберите другую тему или добавьте слова из словаря.'}</p>
    <Link className="button button-primary" to={mode === 'review' ? base + '/practice?mode=cards' : base + '/dictionary'}>
      {mode === 'review' ? 'Открыть карточки' : 'К словарю'}
    </Link>
  </Empty>
  return <WordDeck mode={mode} words={source.data.items} retry={retry} />
}

function WordDeck({ mode, words, retry }: { mode: Mode; words: Word[]; retry: () => void }) {
  const { course } = useStudy()
  const [questions] = useState(() => wordQuestions(mode, shuffle(words), course.locale))
  return <Session mode={mode} questions={questions} retry={retry} />
}

function Session({ mode, questions, lesson, retry }: { mode: Mode; questions: Question[]; lesson?: Lesson; retry: () => void }) {
  const { course, base, answer, complete, lessons } = useStudy()
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState('')
  const [flipped, setFlipped] = useState(false)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const textInput = useRef<HTMLInputElement>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const card = mode === 'cards' || mode === 'review'
  const question = questions[index]
  const selfGrade = card || (!question.choices && Boolean(question.word) && mode === 'words')
  const passed = score >= Math.ceil(questions.length * 0.75)
  const after = lesson && lessons[lessons.indexOf(lesson) + 1]

  function mark(correct: boolean) {
    if (feedback !== null) return
    setFeedback(correct)
    setScore((count) => count + Number(correct))
    answer(correct, question.word?.id)
    requestAnimationFrame(() => feedbackRef.current?.focus())
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!value.trim() || feedback !== null) return
    mark(question.choices ? value === question.answer : answerMatches(value, question.answer, course.locale))
  }

  function next() {
    if (index + 1 === questions.length) {
      if (mode === 'grammar' && lesson && passed) complete(lesson.id)
      setDone(true)
      return
    }
    setValue('')
    setFlipped(false)
    setFeedback(null)
    setIndex((previous) => previous + 1)
  }

  function insert(letter: string) {
    const field = textInput.current
    if (!field) return
    const start = field.selectionStart ?? value.length
    const end = field.selectionEnd ?? start
    setValue(value.slice(0, start) + letter + value.slice(end))
    requestAnimationFrame(() => {
      field.focus()
      field.setSelectionRange(start + 1, start + 1)
    })
  }

  if (done) return <section className="panel result-card">
    <span className="feature-icon sage"><CheckCircle2 size={26} aria-hidden="true" /></span>
    <h2>{mode === 'grammar' ? (passed ? 'Урок пройден!' : 'Попробуйте ещё раз') : 'Тренировка завершена'}</h2>
    <p>Верных ответов: <strong>{score} из {questions.length}</strong>.</p>
    {mode === 'grammar' && !passed && <p>Чтобы пройти урок, нужно набрать минимум 75%.</p>}
    <div className="button-row">
      {mode === 'grammar' && passed && after && <Link className="button button-primary" to={base + '/course/' + after.id}>Следующий урок</Link>}
      <button className="button button-soft" onClick={retry}>Повторить</button>
      <Link className="button button-soft" to={lesson ? base + '/course/' + lesson.id : base + '/practice'}>{lesson ? 'К уроку' : 'Все упражнения'}</Link>
    </div>
  </section>

  return <section className="panel quiz" aria-label="Текущее упражнение">
    <div className="quiz-progress"><span>Задание {index + 1} из {questions.length}</span>
      <ProgressBar value={Math.round(index / questions.length * 100)} label="Прогресс тренировки" />
    </div>
    <div className="question-heading">
      <p>{selfGrade ? 'Вспомните перевод' : question.label}</p>
      {question.prompt && <h2 lang={question.lang === 'target' ? course.id : undefined}>{question.prompt}</h2>}
      {question.hint && <p>{question.hint}</p>}
    </div>
    {selfGrade ? <>
      {flipped && <p className="card-translation" role="status">{question.answer}</p>}
      {feedback === null && <div className="button-row">
        {flipped ? <>
          <button className="button button-soft" onClick={() => mark(false)}>Ещё учу</button>
          <button className="button button-primary" onClick={() => mark(true)}>Знаю</button>
        </> : <button className="button button-primary" onClick={() => setFlipped(true)}>Показать перевод</button>}
      </div>}
    </> : <form onSubmit={submit}>
      {question.choices ? <fieldset className="choices" disabled={feedback !== null}>
        <legend className="sr-only">Варианты ответа</legend>
        {question.choices.map((choice) => <label key={choice} className="choice">
          <input type="radio" name="answer" checked={choice === value} onChange={() => setValue(choice)} />
          <span lang={mode === 'antonyms' ? course.id : undefined}>{choice}</span></label>)}
      </fieldset> : <>
        <input ref={textInput} className="answer-field" value={value} onChange={(event) => setValue(event.target.value)}
          aria-label="Ваш ответ" disabled={feedback !== null} placeholder="Ваш ответ" autoComplete="off" spellCheck={false} />
        {feedback === null && course.id === 'tr' && <div className="letter-keys" aria-label="Турецкие буквы" role="group">
          {Array.from('çğıİöşü', (letter) => <button key={letter} type="button" className="icon-button"
            lang="tr" onClick={() => insert(letter)}>{letter}</button>)}
        </div>}
      </>}
      {feedback === null && <div className="button-row">
        <button type="submit" className="button button-primary" disabled={!value.trim()}>Проверить</button>
      </div>}
    </form>}
    {feedback !== null && <div className={feedback ? 'feedback correct' : 'feedback incorrect'} tabIndex={-1} ref={feedbackRef}>
      <strong>{feedback ? 'Верно!' : 'Запомните ответ'}</strong>
      {!feedback && !selfGrade && mode !== 'antonyms' && <p>{question.answer}</p>}
      {question.note && <p>{question.note}</p>}
      <button className="button button-primary" onClick={next}>{index + 1 === questions.length ? 'Показать результат' : 'Далее'}</button>
    </div>}
  </section>
}
