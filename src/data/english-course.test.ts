import { describe, expect, it } from 'vitest'
import { englishCourse } from './english-course'
import { englishHandbook } from './english-handbook'
import stats from './generated/en-stats.json'
import words from './generated/en-words.json'

describe('English learning materials', () => {
  it('supplies a complete sequence of lessons with vocabulary, examples, dialogues and practice', () => {
    const lessons = englishCourse.units.flatMap((unit) => unit.lessons)
    const topics = new Set(englishCourse.topics.map(({ id }) => id))
    expect(englishCourse.units).toHaveLength(6)
    expect(new Set(lessons.map(({ id }) => id)).size).toBe(24)
    expect(lessons.some(({ id }) => id === 'greetings')).toBe(true)
    expect(lessons.some(({ id }) => id === 'cafe')).toBe(true)
    for (const lesson of lessons) {
      expect(topics.has(lesson.topic)).toBe(true)
      expect(lesson.examples).toHaveLength(4)
      expect(lesson.dialogue.length).toBeGreaterThanOrEqual(2)
      expect(lesson.drills).toHaveLength(4)
      for (const drill of lesson.drills) {
        expect(new Set(drill.choices).size).toBe(3)
        expect(drill.choices).toContain(drill.answer)
        expect(drill.explanation).toBeTruthy()
      }
    }
  })

  it('includes 3,600 frequency entries, thematic vocabulary, and preserves each starter word ID', async () => {
    const loaded = await englishCourse.loadWords()
    const ids = loaded.map(({ id }) => id)
    expect(words).toHaveLength(3600)
    expect(words.filter(([, , pos]) => pos === 'verb')).toHaveLength(stats.verbs)
    expect(new Set(ids).size).toBe(ids.length)
    expect(loaded.every(({ translation }) => /[а-яё]/iu.test(translation))).toBe(true)
    expect(loaded.find(({ id }) => id === 'en-i')?.text).toBe('I')
    for (const word of ['Hello!', 'Good morning!', 'My name is Alex.', 'What’s your name?', 'Nice to meet you.',
      'See you later.', 'a coffee', 'a tea', 'some water', 'an apple', 'The bill, please.', 'Could I have a coffee, please?']) {
      expect(ids).toContain('en-' + word)
    }
    for (const { id } of englishCourse.topics) expect(loaded.some(({ topic }) => topic === id)).toBe(true)
  })

  it('provides complete handbook tables, verified internal lesson links and original readings', () => {
    const { chapters, conjugations, readings, books, sources } = englishHandbook
    const lessonIds = new Set(englishCourse.units.flatMap(({ lessons }) => lessons.map(({ id }) => id)))
    expect(chapters).toHaveLength(13)
    const alphabet = chapters.find(({ id }) => id === 'alphabet')?.blocks.find((block) => block.kind === 'table')
    const tenses = chapters.find(({ id }) => id === 'tenses')?.blocks.find((block) => block.kind === 'table')
    expect(alphabet?.kind === 'table' && alphabet.table.rows).toHaveLength(26)
    expect(tenses?.kind === 'table' && tenses.table.rows).toHaveLength(12)
    for (const chapter of chapters) {
      if (chapter.lesson) expect(lessonIds.has(chapter.lesson.id)).toBe(true)
      for (const key of chapter.sources ?? []) expect(sources[key]).toBeDefined()
      for (const block of chapter.blocks) {
        if (block.kind === 'table') expect(block.table.rows.every((row) => row.length === block.table.columns.length)).toBe(true)
        if (block.kind === 'check') expect(block.answers).toHaveLength(block.questions.length)
      }
    }
    expect(conjugations.verbs.find(({ infinitive }) => infinitive === 'go')?.forms[2])
      .toEqual(['goes', 'is going', 'went', 'has gone', 'will go'])
    expect(readings.map(({ level }) => level)).toEqual(['A1', 'A2', 'B1'])
    expect(readings.every(({ questions, answers }) => questions.length === answers.length)).toBe(true)
    expect(books.flatMap(({ items }) => items)).toHaveLength(10)
  })

  it('provides 90 unique translated antonym pairs with contexts for words with several senses', () => {
    const antonyms = englishCourse.antonyms.flatMap((group) => group.pairs)
    expect(antonyms).toHaveLength(90)
    expect(new Set(antonyms.map(({ id }) => id)).size).toBe(90)
    expect(antonyms.every(({ first, second }) => first.translation && second.translation)).toBe(true)
    expect(antonyms.find(({ id }) => id === 'heavy/light')?.context).toBe('О весе.')
    expect(antonyms.find(({ id }) => id === 'light/dark')?.context).toBe('О цвете или освещении.')
  })
})
