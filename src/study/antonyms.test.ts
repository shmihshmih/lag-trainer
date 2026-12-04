import { describe, expect, it } from 'vitest'
import { turkishAntonyms } from '../data/turkish-antonyms'
import { antonymQuestions, findAntonyms } from './antonyms'

const pairs = turkishAntonyms.flatMap((group) => group.pairs)

describe('antonym dictionary', () => {
  it('ships six nonempty groups of unique bilingual pairs', () => {
    expect(turkishAntonyms).toHaveLength(6)
    expect(pairs).toHaveLength(116)
    expect(new Set(pairs.map(({ id }) => id)).size).toBe(pairs.length)
    expect(pairs.every(({ first, second }) => first.text && first.translation &&
      second.text && second.translation && first.text !== second.text)).toBe(true)
  })

  it('matches either language and tolerates missing Turkish diacritics', () => {
    expect(findAntonyms(turkishAntonyms, '', '  AGIR  ')[0].pairs.map(({ id }) => id)).toEqual(['ağır/hafif'])
    expect(findAntonyms(turkishAntonyms, 'states', 'ХОЛОДНЫЙ')[0].pairs.map(({ id }) => id)).toEqual(['sıcak/soğuk'])
    expect(findAntonyms(turkishAntonyms, 'place', 'холодный')).toEqual([])
    expect(findAntonyms(turkishAntonyms, 'time')).toHaveLength(1)
  })

  it('trains the pair in both directions and reports both meanings', () => {
    const [pair] = pairs
    const [forward] = antonymQuestions([pair], turkishAntonyms, 'tr-TR', () => 0.9)
    const [reverse] = antonymQuestions([pair], turkishAntonyms, 'tr-TR', () => 0.1)
    expect(forward).toMatchObject({ prompt: 'büyük', answer: 'küçük', note: 'büyük — большой · küçük — маленький' })
    expect(reverse).toMatchObject({ prompt: 'küçük', answer: 'büyük', note: 'küçük — маленький · büyük — большой' })
    expect(antonymQuestions(pairs, turkishAntonyms, 'tr-TR')).toHaveLength(10)
  })

  it('keeps senses explicit and excludes other valid opposites from the distractors', () => {
    const color = pairs.find(({ id }) => id === 'açık/koyu')!
    const [question] = antonymQuestions([color], turkishAntonyms, 'tr-TR', () => 0.9)
    expect(question).toMatchObject({ prompt: 'açık', answer: 'koyu', hint: 'Об оттенке цвета.' })
    expect(question.choices).toHaveLength(4)
    expect(question.choices?.filter((choice) => choice === 'koyu')).toHaveLength(1)
    expect(question.choices).not.toContain('kapalı')
    expect(question.choices).not.toContain('açık')
  })
})
