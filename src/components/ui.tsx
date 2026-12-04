import type { ReactNode } from 'react'
import { Activity, BookOpen, BriefcaseBusiness, CalendarDays, CircleHelp, Coffee,
  Globe2, HeartPulse, House, Leaf, Map, MessagesSquare, Sparkles, Users } from 'lucide-react'

const icons = { activity: Activity, book: BookOpen, briefcase: BriefcaseBusiness, calendar: CalendarDays,
  coffee: Coffee, globe: Globe2, heart: HeartPulse, home: House, leaf: Leaf, map: Map,
  messages: MessagesSquare, sparkles: Sparkles, users: Users }

export function TopicIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? BookOpen
  return <Icon size={size} aria-hidden="true" />
}

export function Flag({ id, flag }: { id: string; flag: string }) {
  return id === 'tr' ? <span className="turkish-flag" aria-hidden="true"><i /><b>★</b></span>
    : <span className={`emoji-flag flag-${id}`} aria-hidden="true">{flag}</span>
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return <div className="progress-track" role="progressbar" aria-label={label} aria-valuenow={value}
    aria-valuemin={0} aria-valuemax={100}><span style={{ width: value + '%' }} /></div>
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="page-title"><h1>{title}</h1>{children && <p>{children}</p>}</div>
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return <section className="panel empty"><CircleHelp size={25} aria-hidden="true" /><h2>{title}</h2>{children}</section>
}

export function LoadState({ error, retry }: { error?: boolean; retry?: () => void }) {
  if (error) return <div className="panel empty" role="alert"><p>Не удалось загрузить данные.</p>
    {retry && <button className="button button-primary" onClick={retry}>Повторить попытку</button>}</div>
  return <p className="loading" role="status">Загрузка…</p>
}

export const quantity = (value: number) => value.toLocaleString('ru-RU')
