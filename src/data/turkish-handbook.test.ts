import { describe, expect, it } from 'vitest'
import { handbookVerbs, personalPronouns, tenseColumns } from './turkish-conjugations'
import { handbookBooks, handbookChapters, handbookReadings, handbookSources } from './turkish-handbook'
import { turkishUnits } from './turkish-lessons'

describe('Turkish handbook', () => {
  it('lists the full alphabet, with uppercase and lowercase forms in the correct order', () => {
    const alphabet = handbookChapters.find(({ id }) => id === 'alphabet')
    const letters = alphabet?.blocks.find((block) => block.kind === 'table')
    if (letters?.kind !== 'table') throw new Error('Missing alphabet table')
    expect(letters.table.rows.map(([letter]) => letter)).toEqual([
      'A a', 'B b', 'C c', 'Ç ç', 'D d', 'E e', 'F f', 'G g', 'Ğ ğ', 'H h', 'I ı', 'İ i', 'J j', 'K k', 'L l',
      'M m', 'N n', 'O o', 'Ö ö', 'P p', 'R r', 'S s', 'Ş ş', 'T t', 'U u', 'Ü ü', 'V v', 'Y y', 'Z z',
    ])
    expect(letters.table.rows.every((row) => row.length === 4 && row.every(Boolean))).toBe(true)
  })

  it('supplies every person and tense for four verbs, including the common changes of stem', () => {
    expect(handbookVerbs).toHaveLength(4)
    expect(personalPronouns).toHaveLength(6)
    expect(tenseColumns).toHaveLength(5)
    for (const verb of handbookVerbs) {
      expect(verb.forms).toHaveLength(6)
      expect(verb.forms.every((row) => row.length === 5 && row.every(Boolean))).toBe(true)
    }
    expect(handbookVerbs.find(({ infinitive }) => infinitive === 'gitmek')?.forms[0])
      .toEqual(['gidiyorum', 'giderim', 'gittim', 'gitmişim', 'gideceğim'])
    expect(handbookVerbs.find(({ infinitive }) => infinitive === 'okumak')?.forms[3])
      .toEqual(['okuyoruz', 'okuruz', 'okuduk', 'okumuşuz', 'okuyacağız'])
  })

  it('keeps reference tables, lesson links and self-check keys complete', () => {
    const ids = handbookChapters.map(({ id }) => id)
    const lessons = new Set(turkishUnits.flatMap((unit) => unit.lessons.map(({ id }) => id)))
    expect(new Set(ids).size).toBe(ids.length)
    for (const chapter of handbookChapters) {
      expect(chapter.blocks.length).toBeGreaterThan(1)
      for (const key of chapter.sources ?? []) expect(handbookSources[key]).toBeDefined()
      if (chapter.lesson) expect(lessons.has(chapter.lesson.id)).toBe(true)
      for (const block of chapter.blocks) {
        if (block.kind === 'table') expect(block.table.rows.every((row) => row.length === block.table.columns.length)).toBe(true)
        if (block.kind === 'check') expect(block.answers).toHaveLength(block.questions.length)
      }
    }
  })

  it('includes independent practice texts and at least one publisher link at every reading stage', () => {
    expect(handbookReadings.map(({ level }) => level)).toEqual(['A1', 'A2', 'B1'])
    for (const reading of handbookReadings) {
      expect(reading.paragraphs.length).toBeGreaterThan(1)
      expect(reading.translation).toBeTruthy()
      expect(reading.vocabulary.every(({ text, translation }) => text && translation)).toBe(true)
      expect(reading.answers).toHaveLength(reading.questions.length)
    }
    expect(handbookBooks.map(({ level }) => level)).toEqual(['A1', 'A1–A2', 'A2–B1', 'B1–B2', 'C1–C2 и оригинальная проза'])
    for (const { items } of handbookBooks) {
      expect(items.length).toBeGreaterThan(0)
      for (const { url } of items) expect(new URL(url).protocol).toBe('https:')
    }
  })
})
