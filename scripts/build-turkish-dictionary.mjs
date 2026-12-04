import { createReadStream } from 'node:fs'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { createInterface } from 'node:readline'

const [frequencyFile = '.cache/tr-frequency.txt', dictionaryFile = '.cache/tr-wiktionary.jsonl'] = process.argv.slice(2)
const frequency = new Map((await readFile(frequencyFile, 'utf8')).trim().split(/\r?\n/)
  .map((line, index) => [line.split(' ')[0], index + 1]))
const turkishWord = /^[abcçdefgğhıijklmnoöprsştuüvyzâîû]+$/u
const parts = new Set(['noun', 'adj', 'verb', 'adv', 'pron', 'conj', 'intj', 'num', 'particle', 'postp', 'prep'])
const blocked = /(?:вульгар|бранн|обсцен|груб\.|нецензур|устар\.|диалект|архаич|эротич|сленг)/iu
const themes = [
  ['people', /семья|родствен|профессии|люди|человек|родства/iu],
  ['food', /еда|пищ[ае]|напит|блюда|овощ|фрукт|ягод|кулинар|молоч|яблок|кондитер/iu],
  ['home', /мебель|жилище|дом\/tr|посуда|быт|одежд|обувь/iu],
  ['city', /город|транспорт|дороги|здания|путешеств|автомобил|железнодор/iu],
  ['time', /время|дни недели|месяцы|числа|числительные|календар/iu],
  ['nature', /животн|птиц|рыбы|растен|цветы|погода|природа|деревья|насеком/iu],
  ['health', /анатом|части тела|болезн|медицин|здоровье/iu],
  ['work', /работа\/tr|образовани|учёба|школ|финанс|экономик|компьютер/iu],
]

const entries = new Map()
const lines = createInterface({ input: createReadStream(dictionaryFile, { encoding: 'utf8' }), crlfDelay: Infinity })
for await (const line of lines) {
  if (!line.trim()) continue
  const { word, pos, senses, categories = [] } = JSON.parse(line)
  const rank = frequency.get(word)
  if (!rank || !turkishWord.test(word) || !parts.has(pos)) continue
  if (pos === 'verb' && !/(mak|mek)$/u.test(word)) continue

  const glosses = senses
    .filter((sense) => !sense.form_of && !sense.alt_of && !sense.tags?.some((tag) => /form-of|obsolete|vulgar|rare/i.test(tag)))
    .flatMap((sense) => sense.glosses ?? [])
    .map((gloss) => gloss.replace(/\s*:?Шаблон:пример.*$/iu, '').replace(/\s+/gu, ' ').trim())
    .filter((gloss) => /[а-яё]/iu.test(gloss) && !blocked.test(gloss) && gloss.length <= 110 &&
      !/^(?:перен\.|форма|то же, что|см\.|сокр\.|вариант|мн\.|устарев)/iu.test(gloss))
  if (!glosses.length) continue

  const id = 'tr-' + word
  const existing = entries.get(id)
  if (existing) continue
  const topic = pos === 'verb' ? 'verbs' : themes.find(([, pattern]) =>
    categories.some(({ name }) => pattern.test(name)))?.[0] ?? 'common'
  entries.set(id, { id, text: word, translation: [...new Set(glosses)].slice(0, 3).join(' · '), pos, topic, rank })
}

const words = [...entries.values()].sort((first, second) => first.rank - second.rank).slice(0, 3600)
if (words.length !== 3600) throw new Error('В источниках найдено меньше 3600 слов с переводом')
await mkdir('src/data/generated', { recursive: true })
await writeFile('src/data/generated/tr-words.json', '[\n' + words.map((word) => JSON.stringify(word)).join(',\n') + '\n]\n')
await writeFile('src/data/generated/tr-stats.json', JSON.stringify({
  words: words.length, verbs: words.filter((word) => word.pos === 'verb').length,
}, null, 2) + '\n')
console.log(`${words.length} слов, ${words.filter((word) => word.pos === 'verb').length} глаголов`)
