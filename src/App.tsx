import { useQuery } from '@tanstack/react-query'
import { BarChart3, BookOpen, BookText, ChartNoAxesColumn, ChevronDown, CircleHelp, Flame, GraduationCap, House,
  Layers3, Menu, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { catalogQuery, courseQuery } from './api/queries'
import { Flag, LoadState } from './components/ui'
import { handbookLoader } from './data/handbooks'
import { Antonyms } from './pages/Antonyms'
import { Dashboard } from './pages/Dashboard'
import { Dictionary } from './pages/Dictionary'
import { CoursePage, GrammarPage, LessonPage } from './pages/Lessons'
import { Practice } from './pages/Practice'
import { MyDictionaries } from './pages/MyDictionaries'
import { Guide, ProgressPage } from './pages/Progress'
import { StudyContext, useStudy } from './study/context'
import { emptyProgress, parseProgress, progressKey, streak, type AllProgress, type Progress } from './study/progress'

const Handbook = lazy(() => import('./pages/Handbook'))

const navigation = [
  { path: '', title: 'Обзор', icon: House },
  { path: '/course', title: 'Мой курс', icon: GraduationCap },
  { path: '/dictionary', title: 'Словарь', icon: BookOpen },
  { path: '/practice', title: 'Тренировка', icon: Layers3 },
  { path: '/grammar', title: 'Грамматика', icon: ChartNoAxesColumn },
  { path: '/handbook', title: 'Справочник', icon: BookText },
  { path: '/progress', title: 'Прогресс', icon: BarChart3 },
]

function readLocalProgress() {
  try { return parseProgress(localStorage.getItem(progressKey)) }
  catch { return {} }
}

function storedCourse() {
  try { return localStorage.getItem('lingua.course') || 'tr' }
  catch { return 'tr' }
}

function CourseFrame({ data, update }: { data: AllProgress; update: (id: string, change: (progress: Progress) => Progress) => Promise<void> }) {
  const { language = 'tr' } = useParams()
  const { data: course, isPending, isError, refetch } = useQuery(courseQuery(language))
  useEffect(() => {
    if (!course) return
    try { localStorage.setItem('lingua.course', course.id) } catch { /* Continue with in-memory progress. */ }
  }, [course])

  if (isPending || isError) return <main className="standalone"><LoadState error={isError} retry={() => void refetch()} /></main>
  if (!course) return language === 'tr' ? <main className="standalone">Курс недоступен.</main> : <Navigate to="/tr" replace />
  return <StudyContext.Provider value={{
    course, progress: data[course.id] ?? emptyProgress,
    updateProgress: (change) => update(course.id, change),
  }}><Shell key={course.id} /></StudyContext.Provider>
}

function Shell() {
  const { course, base, progress } = useStudy()
  const { data: catalog } = useQuery(catalogQuery)
  const [languageMenu, setLanguageMenu] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const languageButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const title = navigation.find(({ path }) => path && location.pathname.startsWith(base + path))?.title ??
    (location.pathname.startsWith(base + '/guide') ? 'Как учиться' : 'Обзор')

  useEffect(() => {
    setLanguageMenu(false)
    setMobileMenu(false)
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView?.()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!languageMenu && !mobileMenu) return
    function dismiss(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setLanguageMenu(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (languageMenu) languageButton.current?.focus()
      setLanguageMenu(false)
      setMobileMenu(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [languageMenu, mobileMenu])

  return <div className="shell">
    <a className="skip" href="#main" onClick={(event) => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>К содержанию</a>
    <aside className={mobileMenu ? 'sidebar sidebar-open' : 'sidebar'} id="navigation">
      <Link to={base} className="brand" aria-label="Lingua, обзор">
        <span className="brand-icon"><BookOpen size={22} strokeWidth={2.25} aria-hidden="true" /></span>
        <span>lingua<span className="brand-dot">.</span></span>
      </Link>
      <nav aria-label="Разделы приложения" className="main-nav">
        <span className="nav-caption">Обучение</span>
        {navigation.filter(({ path }) => path !== '/handbook' || handbookLoader(course.id))
          .map(({ path, title, icon: Icon }) => <NavLink key={path} to={base + path} end={!path}
          onClick={() => setMobileMenu(false)}><Icon size={19} aria-hidden="true" />{title}</NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <NavLink to={base + '/guide'} onClick={() => setMobileMenu(false)}>
          <CircleHelp size={19} aria-hidden="true" /> Как учиться
        </NavLink>
      </div>
    </aside>
    {mobileMenu && <button aria-label="Закрыть навигацию" className="mobile-backdrop" onClick={() => setMobileMenu(false)} />}
    <header className="topbar">
      <div className="topbar-heading">
        <button className="icon-button mobile-toggle" aria-label={mobileMenu ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={mobileMenu} aria-controls="navigation" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={23} /> : <Menu size={23} />}
        </button>
        <span>{title}</span>
      </div>
      <div className="topbar-actions">
        <Link className="streak" to={base + '/progress'} aria-label={`Серия занятий, дней: ${streak(progress.days)}`}>
          <Flame size={18} aria-hidden="true" /> <b>{streak(progress.days)}</b>
        </Link>
        <div className="language-control" ref={menu}>
          <button ref={languageButton} className="language-button" aria-expanded={languageMenu} aria-controls="language-select"
            onClick={() => setLanguageMenu(!languageMenu)} aria-label={`Язык курса: ${course.name}`}>
            <Flag id={course.id} flag={course.flag} /><span>{course.name}</span><ChevronDown size={16} aria-hidden="true" />
          </button>
          {languageMenu && <div className="language-menu" id="language-select">
            {(catalog ?? [course]).map((item) => <button key={item.id} aria-pressed={course.id === item.id} onClick={() => {
              setLanguageMenu(false)
              if (course.id !== item.id) navigate('/' + item.id)
            }}><Flag id={item.id} flag={item.flag} /><span>{item.name}<small>{item.nativeName}</small></span></button>)}
          </div>}
        </div>
      </div>
    </header>
    <main id="main" className="main" tabIndex={-1}><Outlet /></main>
  </div>
}

export function App() {
  const [data, setData] = useState(readLocalProgress)
  const liveData = useRef(data)
  const unsaved = useRef(false)
  const [persistenceError, setPersistenceError] = useState(false)

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.storageArea !== localStorage || (event.key !== progressKey && event.key !== null) || unsaved.current) return
      liveData.current = readLocalProgress()
      setData(liveData.current)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  async function update(id: string, change: (progress: Progress) => Progress) {
    function persist() {
      const current = unsaved.current ? liveData.current : readLocalProgress()
      const next = { ...current, [id]: change(current[id] ?? emptyProgress) }
      try {
        localStorage.setItem(progressKey, JSON.stringify(next))
        unsaved.current = false
      } catch {
        unsaved.current = true
      }
      liveData.current = next
      setData(next)
      setPersistenceError(unsaved.current)
    }

    // Serialize the read and write across tabs when Web Locks are available.
    if (!navigator.locks) return persist()
    let started = false
    try {
      await navigator.locks.request(progressKey, () => {
        started = true
        persist()
      })
    } catch (error) {
      if (started) throw error
      persist()
    }
  }

  return <>
    {persistenceError && <p className="storage-message" role="status">Сохранить данные в браузере не удалось. Изменения доступны до закрытия или обновления страницы.</p>}
    <Routes>
      <Route index element={<Navigate to={'/' + storedCourse()} replace />} />
      <Route path=":language" element={<CourseFrame data={data} update={update} />}>
        <Route index element={<Dashboard />} />
        <Route path="course" element={<CoursePage />} />
        <Route path="course/:lessonId" element={<LessonPage />} />
        <Route path="dictionary" element={<Dictionary />} />
        <Route path="dictionary/mine" element={<MyDictionaries />} />
        <Route path="dictionary/antonyms" element={<Antonyms />} />
        <Route path="practice" element={<Practice />} />
        <Route path="grammar" element={<GrammarPage />} />
        <Route path="handbook" element={<Suspense fallback={<LoadState />}><Handbook /></Suspense>} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="guide" element={<Guide />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  </>
}
