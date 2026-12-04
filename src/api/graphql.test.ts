import { describe, expect, it } from 'vitest'
import { courses } from '../data/courses'
import { executeGraphQL, readCatalog, readCourse, readWords } from './graphql'

describe('GraphQL data', () => {
  it('exposes complete independent courses and the full Turkish curriculum', async () => {
    expect((await readCatalog()).map(({ id }) => id)).toEqual(['tr', 'en', 'fr', 'es'])
    const course = await readCourse('tr')
    const lessons = course?.units.flatMap((unit) => unit.lessons) ?? []
    expect(lessons).toHaveLength(24)
    expect(new Set(lessons.map(({ id }) => id)).size).toBe(24)
    expect(course?.wordCount).toBe(3600)
    expect(course?.antonyms.flatMap(({ pairs }) => pairs)).toHaveLength(116)
    expect(await readCourse('other')).toBeNull()
    const english = await readCourse('en')
    expect(english?.units.flatMap((unit) => unit.lessons)).toHaveLength(24)
    expect(english?.wordCount).toBe(3600)
    expect(english?.antonyms.flatMap(({ pairs }) => pairs)).toHaveLength(90)
    expect((await readWords('en', { topic: 'food', search: 'яблоко' })).items).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: 'en-apple', text: 'apple', translation: 'яблоко' })]),
    )
    for (const id of ['fr', 'es']) {
      expect((await readCourse(id))?.units[0].lessons).toHaveLength(2)
      expect((await readCourse(id))?.antonyms).toEqual([])
      expect((await readWords(id, {})).total).toBe(12)
    }
  })

  it('loads unique entries, known verbs and curated topics', async () => {
    const words = await courses[0].loadWords()
    expect(words.length).toBeGreaterThanOrEqual(3600)
    expect(new Set(words.map((word) => word.id)).size).toBe(words.length)
    expect(words.filter(({ pos }) => pos === 'verb').length).toBeGreaterThanOrEqual(221)
    expect(words.every(({ text, translation }) => text && /[а-яё]/iu.test(translation))).toBe(true)
    const { items } = await readWords('tr', { topic: 'food', limit: 5 })
    expect(items.map(({ text }) => text)).toContain('çay')
    expect(items.every(({ topic }) => topic === 'food')).toBe(true)
  })

  it('searches in both languages and respects filtering, stable pages and query caps', async () => {
    const byText = await readWords('tr', { search: '  CAY ', topic: 'food' })
    expect(byText.items[0].text).toBe('çay')
    const byMeaning = await readWords('tr', { search: 'ЯБЛОКО', ids: ['tr-elma', 'tr-çay'] })
    expect(byMeaning.items.map(({ id }) => id)).toEqual(['tr-elma'])
    expect((await readWords('tr', { ids: [] })).total).toBe(0)
    const [first, second] = await Promise.all([
      readWords('tr', { limit: 200, offset: -3 }), readWords('tr', { limit: 20, offset: 120 }),
    ])
    expect(first.items).toHaveLength(120)
    expect(first.total).toBe(second.total)
    expect(second.items.every(({ id }) => first.items.every((word) => word.id !== id))).toBe(true)
    expect(await readWords('unknown', {})).toEqual({ total: 0, items: [] })
  })

  it('validates GraphQL selections and variables', async () => {
    await expect(executeGraphQL('{ courses { missing } }')).rejects.toThrow('Cannot query field')
    await expect(executeGraphQL('query ($id: ID!) { course(id: $id) { name } }')).rejects.toThrow('was not provided')
  })

  it('includes personal entries in search, selected dictionaries and review without mixing courses', async () => {
    const lists = [{ id: 'mine-my-list', title: 'Моя подборка', words: [
      { id: 'mine-my-word', text: 'kendi sözüm', translation: 'личное слово' },
    ] }]
    const filters = { search: 'ЛИЧНОЕ СЛОВО' }
    expect((await readWords('tr', filters, lists)).items).toEqual([
      { ...lists[0].words[0], topic: 'mine-my-list', pos: '', rank: null },
    ])
    expect((await readWords('tr', { topic: 'mine-my-list' }, lists)).total).toBe(1)
    expect((await readWords('tr', { topic: 'food' }, lists)).items.every(({ topic }) => topic === 'food')).toBe(true)
    expect((await readWords('tr', { ids: ['mine-my-word'] }, lists)).total).toBe(1)
    expect((await readWords('en', filters)).total).toBe(0)
    expect(await executeGraphQL('{ words(course: "en", topic: "mine-my-list") { total } }', undefined, { course: 'tr', lists }))
      .toEqual({ words: { total: 0 } })
  })
})
