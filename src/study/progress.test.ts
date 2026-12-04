import { describe, expect, it } from 'vitest'
import { completeLesson, dayKey, dueWords, emptyProgress, parseProgress, recordAnswer, streak, toggleSaved } from './progress'

describe('progress', () => {
  it('records totals and schedules correct answers and mistakes', () => {
    const now = new Date(2026, 11, 4, 12)
    const known = recordAnswer(emptyProgress, true, 'tr-ev', now)
    expect(known.words['tr-ev']).toEqual({ box: 1, due: now.getTime() + 86_400_000 })
    expect(dueWords(known, now.getTime())).toEqual([])
    expect(dueWords(known, known.words['tr-ev'].due)).toEqual(['tr-ev'])
    const mistaken = recordAnswer(recordAnswer(known, true, 'tr-ev', now), false, 'tr-ev', now)
    expect(mistaken).toMatchObject({ correct: 2, attempted: 3, days: { '2026-12-04': 3 } })
    expect(mistaken.words['tr-ev']).toEqual({ box: 0, due: now.getTime() + 600_000 })
    expect(recordAnswer(mistaken, true, undefined, now).words).toEqual(mistaken.words)
  })

  it('caps the review box and returns due words oldest first', () => {
    const now = new Date(2026, 11, 4, 12)
    let result = emptyProgress
    for (let index = 0; index < 8; index++) result = recordAnswer(result, true, 'tr-ev', now)
    expect(result.words['tr-ev'].box).toBe(5)
    result = recordAnswer(result, false, 'tr-su', now)
    expect(dueWords(result, result.words['tr-ev'].due)).toEqual(['tr-su', 'tr-ev'])
  })

  it('calculates streaks through yesterday and across months', () => {
    const days = { '2026-11-29': 2, '2026-11-30': 1, '2026-12-01': 5 }
    expect(dayKey(new Date(2026, 0, 3))).toBe('2026-01-03')
    expect(streak(days, new Date(2026, 11, 1))).toBe(3)
    expect(streak(days, new Date(2026, 11, 2))).toBe(3)
    expect(streak(days, new Date(2026, 11, 3))).toBe(0)
  })

  it('stores unique lesson IDs and toggles saved words', () => {
    const progress = toggleSaved(completeLesson(completeLesson(emptyProgress, 'greetings'), 'greetings'), 'tr-ev')
    expect(progress.completed).toEqual(['greetings'])
    expect(progress.saved).toEqual(['tr-ev'])
    expect(toggleSaved(progress, 'tr-ev').saved).toEqual([])
    expect(emptyProgress.completed).toEqual([])
  })

  it('restores valid courses independently of corrupt ones', () => {
    expect(parseProgress('{oops')).toEqual({})
    expect(parseProgress('[]')).toEqual({})
    expect(parseProgress(null)).toEqual({})
    expect(parseProgress(JSON.stringify({
      tr: emptyProgress, en: { ...emptyProgress, correct: 1 },
      fr: { ...emptyProgress, words: { test: { box: 12, due: 0 } } }, es: { saved: [] },
    }))).toEqual({ tr: emptyProgress })
  })
})
