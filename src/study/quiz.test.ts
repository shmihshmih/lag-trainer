import { describe, expect, it } from 'vitest'
import { turkishUnits } from '../data/turkish-lessons'
import type { Word } from '../data/types'
import { answerMatches, grammarQuestions, readingQuestions, shuffle, wordQuestions } from './quiz'

const words: Word[] = [
  { id: '1', text: 'gün', translation: 'день', pos: 'noun', topic: 'time', rank: 1 },
  { id: '2', text: 'gündüz', translation: 'день; дневное время', pos: 'noun', topic: 'time', rank: 2 },
  { id: '3', text: 'gece', translation: 'ночь', pos: 'noun', topic: 'time', rank: 3 },
]

describe('practice questions', () => {
  it('normalizes typography and Turkish case while requiring the correct letters', () => {
    expect(answerMatches('  IŞIK! ', 'ışık', 'tr-TR')).toBe(true)
    expect(answerMatches('ANKARA’YA', "Ankara'ya", 'tr-TR')).toBe(true)
    expect(answerMatches('cao', 'çağ', 'tr-TR')).toBe(false)
    expect(answerMatches('cafe\u0301', 'café', 'fr-FR')).toBe(true)
    expect(answerMatches('Hola', '¡Hola!', 'es-ES')).toBe(true)
  })

  it('shuffles without changing the source', () => {
    const values = [1, 2, 3, 4]
    expect(shuffle(values, () => 0)).toEqual([2, 3, 4, 1])
    expect(values).toEqual([1, 2, 3, 4])
  })

  it('uses the foreign spelling for writing and avoids duplicate translations and spellings in choices', () => {
    const anotherMeaning = { ...words[0], id: '4', text: 'GÜN', translation: 'дата' }
    const [choice] = wordQuestions('words', [...words, anotherMeaning], 'tr-TR')
    expect(choice.choices?.sort()).toEqual(['день', 'ночь'])
    expect(wordQuestions('writing', words, 'tr-TR')[0]).toMatchObject({ prompt: 'день', answer: 'gün' })
    expect(wordQuestions('words', words.slice(0, 1), 'tr-TR')[0].choices).toBeUndefined()
    expect(wordQuestions('cards', [], 'tr-TR')).toEqual([])
  })

  it('always includes the answer exactly once in grammar and dialogue questions', () => {
    for (const { lessons } of turkishUnits) {
      for (const lesson of lessons) {
        expect(lesson.examples.length).toBeGreaterThanOrEqual(3)
        const questions = [...grammarQuestions(lesson), ...readingQuestions(lesson, lesson.dialogue)]
        for (const question of questions) {
          expect(question.prompt).toBeTruthy()
          expect(question.choices?.filter((choice) => choice === question.answer)).toHaveLength(1)
          expect(question.choices?.every(Boolean)).toBe(true)
        }
      }
    }
  })
})
