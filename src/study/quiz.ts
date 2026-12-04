import type { Lesson, Word } from '../data/types'

export type Mode = 'cards' | 'words' | 'writing' | 'grammar' | 'review' | 'reading' | 'antonyms'

export type Question = {
  prompt: string
  label: string
  answer: string
  choices?: string[]
  hint?: string
  note?: string
  word?: Word
  lang?: 'target'
}

export function shuffle<T>(values: T[], random = Math.random): T[] {
  const copy = [...values]
  for (let index = copy.length - 1; index > 0; index--) {
    const target = Math.floor(random() * (index + 1))
    ;[copy[index], copy[target]] = [copy[target], copy[index]]
  }
  return copy
}

export function answerMatches(value: string, expected: string, locale: string) {
  const clean = (text: string) => text.normalize('NFC').trim().toLocaleLowerCase(locale)
    .replace(/[’‘]/g, "'").replace(/^[¿¡]|[.!?…]+$/gu, '').trim().replace(/\s+/gu, ' ')
  return clean(value) === clean(expected)
}

export function wordQuestions(mode: Mode, words: Word[], locale: string): Question[] {
  return words.slice(0, 10).map((word) => {
    if (mode === 'writing') {
      return {
        label: 'Напишите перевод',
        prompt: word.translation,
        answer: word.text, note: word.translation, word,
      }
    }
    const shown = new Set(word.translation.split(/\s*[,;·]\s*/u).map((part) => part.trim().toLocaleLowerCase('ru')))
    const alternatives = shuffle(words.filter((candidate) =>
      !answerMatches(candidate.text, word.text, locale) &&
      !candidate.translation.split(/\s*[,;·]\s*/u).some((part) => shown.has(part.trim().toLocaleLowerCase('ru')))))
      .map((candidate) => candidate.translation)
    const wrong = [...new Set(alternatives)].slice(0, 3)
    return {
      label: 'Выберите перевод', prompt: word.text, answer: word.translation,
      choices: wrong.length ? shuffle([word.translation, ...wrong]) : undefined,
      word, lang: 'target',
    }
  })
}

export function grammarQuestions(lesson: Lesson): Question[] {
  return lesson.drills.map((drill) => ({
    label: 'Выберите правильный вариант', prompt: drill.prompt, answer: drill.answer,
    choices: shuffle(drill.choices), note: drill.explanation,
  }))
}

export function readingQuestions(lesson: Lesson, alternatives: Lesson['dialogue']): Question[] {
  return lesson.dialogue.map((line) => ({
    label: 'Прочитайте реплику и выберите перевод', prompt: line.text, answer: line.translation,
    choices: shuffle([line.translation, ...shuffle([...new Set(alternatives
      .filter((pair) => pair.translation !== line.translation).map((pair) => pair.translation))]).slice(0, 3)]),
    lang: 'target',
  }))
}
