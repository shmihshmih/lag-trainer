import { isLexicon, personalPrefix, type Lexicon, type PersonalDictionary } from './personal-dictionaries'

const dayMs = 86_400_000
export const progressKey = 'lingua.progress.v1'
export const dailyGoal = 5

export type Review = { box: number; due: number }
export type Progress = {
  completed: string[]
  saved: string[]
  words: Record<string, Review>
  days: Record<string, number>
  correct: number
  attempted: number
  lexicon?: Lexicon
}

export type AllProgress = Record<string, Progress>
export const emptyProgress: Progress = { completed: [], saved: [], words: {}, days: {}, correct: 0, attempted: 0 }

export function dayKey(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0')).join('-')
}

export function streak(days: Progress['days'], now = new Date()) {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
  let count = 0
  if (!days[dayKey(day)]) day.setDate(day.getDate() - 1)
  while (days[dayKey(day)]) {
    count++
    day.setDate(day.getDate() - 1)
  }
  return count
}

export const dueWords = (progress: Progress, now = Date.now()) =>
  Object.entries(progress.words).filter(([, review]) => review.due <= now)
    .sort(([, a], [, b]) => a.due - b.due).map(([id]) => id)

export function recordAnswer(progress: Progress, correct: boolean, word?: string, now = new Date()): Progress {
  const today = dayKey(now)
  const updated = {
    ...progress,
    attempted: progress.attempted + 1,
    correct: progress.correct + Number(correct),
    days: { ...progress.days, [today]: (progress.days[today] ?? 0) + 1 },
  }
  if (word && hasWord(progress, word)) {
    const days = [0, 1, 3, 7, 14, 30]
    const box = correct ? Math.min((progress.words[word]?.box ?? 0) + 1, days.length - 1) : 0
    updated.words = { ...progress.words, [word]: {
      box, due: now.getTime() + (box === 0 ? 10 * 60_000 : days[box] * dayMs),
    } }
  }
  return updated
}

export function completeLesson(progress: Progress, id: string): Progress {
  return progress.completed.includes(id) ? progress : { ...progress, completed: [...progress.completed, id] }
}

export function toggleSaved(progress: Progress, id: string): Progress {
  if (!hasWord(progress, id)) return progress
  return { ...progress, saved: progress.saved.includes(id)
    ? progress.saved.filter((item) => item !== id) : [...progress.saved, id] }
}

function hasWord(progress: Progress, id: string) {
  return !id.startsWith(personalPrefix) || progress.lexicon?.lists.some((list) => list.words.some((word) => word.id === id))
}

export function replaceDictionaries(progress: Progress, lists: PersonalDictionary[], revision: string): Progress {
  const existing = new Set(lists.flatMap((list) => list.words.map((word) => word.id)))
  const keep = (id: string) => !id.startsWith(personalPrefix) || existing.has(id)
  return {
    ...progress,
    lexicon: { lists, revision },
    saved: progress.saved.filter(keep),
    words: Object.fromEntries(Object.entries(progress.words).filter(([id]) => keep(id))),
  }
}

function dictionary(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value))
}

function stringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function count(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function isProgress(value: unknown): value is Progress {
  return dictionary(value) && stringList(value.completed) && stringList(value.saved) &&
    count(value.correct) && count(value.attempted) && value.correct <= value.attempted &&
    dictionary(value.days) && Object.values(value.days).every(count) &&
    dictionary(value.words) && Object.values(value.words).every((review) =>
      dictionary(review) && count(review.box) && review.box <= 5 && count(review.due))
}

export function parseProgress(raw: string | null): AllProgress {
  try {
    const data: unknown = JSON.parse(raw ?? '{}')
    if (!dictionary(data)) return {}
    const entries = Object.entries(data).filter(
      (entry): entry is [string, Progress] => /^[a-z][a-z0-9-]*$/.test(entry[0]) && isProgress(entry[1]),
    )
    return Object.fromEntries(entries.map(([id, { lexicon, ...progress }]) => {
      if (lexicon === undefined) return [id, progress]
      return [id, isLexicon(lexicon) ? { ...progress, lexicon } : replaceDictionaries(progress, [], '')]
    }))
  } catch {
    return {}
  }
}

