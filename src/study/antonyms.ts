import type { AntonymGroup, AntonymPair } from '../data/types'
import { answerMatches, shuffle, type Question } from './quiz'
import { searchKey } from './search'

export function findAntonyms(groups: AntonymGroup[], groupId = '', search = '') {
  const needle = searchKey(search.trim())
  return groups
    .filter(({ id }) => !groupId || id === groupId)
    .map((group) => ({
      ...group,
      pairs: needle ? group.pairs.filter(({ first, second }) =>
        [first.text, second.text, first.translation, second.translation].some((text) => searchKey(text).includes(needle))) : group.pairs,
    }))
    .filter((group) => group.pairs.length > 0)
}

export function antonymQuestions(
  selection: AntonymPair[], groups: AntonymGroup[], locale: string, random = Math.random,
): Question[] {
  const allPairs = groups.flatMap((group) => group.pairs)
  const match = (a: string, b: string) => answerMatches(a, b, locale)
  return shuffle(selection, random).slice(0, 10).map((pair) => {
    const reverse = random() < 0.5
    const [prompt, answer] = reverse ? [pair.second, pair.first] : [pair.first, pair.second]
    // A word can have more than one antonym in the dictionary depending on its sense.
    const opposites = allPairs.flatMap(({ first, second }) => match(first.text, prompt.text) ? [second.text]
      : match(second.text, prompt.text) ? [first.text] : [])
    const sameGroup = groups.find((group) => group.pairs.some(({ id }) => id === pair.id))?.pairs ?? []
    const terms = (pairs: AntonymPair[]) => pairs.flatMap(({ first, second }) => [first.text, second.text])
    const candidates = [...shuffle(terms(sameGroup), random), ...shuffle(terms(allPairs), random)]
    const wrong = [...new Set(candidates)].filter((candidate) =>
      !match(candidate, prompt.text) && !match(candidate, answer.text) && !opposites.some((opposite) => match(candidate, opposite)),
    ).slice(0, 3)
    return {
      label: 'Подберите противоположное слово', prompt: prompt.text, answer: answer.text,
      choices: wrong.length ? shuffle([answer.text, ...wrong], random) : undefined,
      hint: pair.context,
      note: `${prompt.text} — ${prompt.translation} · ${answer.text} — ${answer.translation}`,
      lang: 'target',
    }
  })
}
