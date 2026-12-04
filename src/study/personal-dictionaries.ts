import type { Pair, Topic } from '../data/types'

export type PersonalWord = Pair & { id: string }
export type PersonalDictionary = { id: string; title: string; words: PersonalWord[] }
export type Lexicon = { revision: string; lists: PersonalDictionary[] }
export const personalPrefix = 'mine-'

export function newPersonalId() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(12))
  return personalPrefix + Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export const normalizeEntry = (text: string) => text.trim().normalize('NFC').replace(/\s+/gu, ' ')
const entryKey = (text: string, locale: string) => normalizeEntry(text).toLocaleLowerCase(locale)

export function personalTopics(lexicon?: Lexicon): Topic[] {
  return (lexicon?.lists ?? []).map(({ id, title }) => ({ id, title, icon: 'book' }))
}

export function appendEntries(words: PersonalWord[], additions: PersonalWord[], locale: string) {
  const known = new Set(words.map(({ text }) => entryKey(text, locale)))
  const unique = additions.filter(({ text }) => {
    const key = entryKey(text, locale)
    if (known.has(key)) return false
    known.add(key)
    return true
  })
  return { words: unique.length ? [...words, ...unique] : words, added: unique.length }
}

export function editEntry(words: PersonalWord[], entry: PersonalWord, locale: string): PersonalWord[] {
  const key = entryKey(entry.text, locale)
  if (words.some(({ text, id }) => id !== entry.id && entryKey(text, locale) === key)) {
    throw new Error('В этом словаре уже есть такое слово или фраза.')
  }
  if (!words.some(({ id }) => id === entry.id)) throw new Error('Этой записи уже нет в словаре.')
  return words.map((word) => word.id === entry.id ? entry : word)
}

export function validateTitle(title: string, lists: PersonalDictionary[], currentId?: string) {
  if (!title) throw new Error('Введите название словаря.')
  if (title.length > 80) throw new Error('Название должно содержать до 80 символов.')
  const key = entryKey(title, 'ru-RU')
  if (lists.some((list) => list.id !== currentId && entryKey(list.title, 'ru-RU') === key)) {
    throw new Error('Словарь с таким названием уже есть.')
  }
}

export function isLexicon(value: unknown): value is Lexicon {
  if (!isObject(value) || typeof value.revision !== 'string' || !Array.isArray(value.lists)) return false
  const ids = new Set<string>()
  const validId = (id: unknown) => {
    if (typeof id !== 'string' || !/^mine-[a-f0-9]{24}$/u.test(id) || ids.has(id)) return false
    ids.add(id)
    return true
  }
  return value.lists.every((list) => isObject(list) && validId(list.id) &&
    typeof list.title === 'string' && Boolean(list.title.trim()) && Array.isArray(list.words) &&
    list.words.every((word) => isObject(word) && validId(word.id) &&
      typeof word.text === 'string' && Boolean(word.text.trim()) &&
      typeof word.translation === 'string' && Boolean(word.translation.trim())))
}

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value))
}

export function parseDictionaryImport(source: string): Pair[] {
  const lines = source.replace(/^\uFEFF/u, '').split(/\r\n|\n|\r/u)
    .map((text, index) => ({ text: text.trim(), number: index + 1 })).filter(({ text }) => text)
  if (!lines.length) throw new Error('Вставьте список слов или выберите файл.')
  const first = lines[0].text.replace(/"(?:[^"]|"")*"/gu, '')
  const separator = ['\t', ';', ','].find((character) => first.includes(character))
  if (!separator) throw new Error(`Строка ${lines[0].number}. Разделите слово и перевод табуляцией, точкой с запятой или запятой.`)

  const cell = `(?:"((?:[^"]|"")*)"|([^"${separator}]*?))`
  const row = new RegExp(`^\\s*${cell}\\s*${separator}\\s*${cell}\\s*$`, 'u')
  const entries = lines.map(({ text, number }) => {
    const match = row.exec(text)
    const word = match && normalizeEntry(match[1]?.replace(/""/gu, '"') ?? match[2])
    const translation = match && normalizeEntry(match[3]?.replace(/""/gu, '"') ?? match[4])
    if (!word || !translation) throw new Error(`Строка ${number}. Нужны два заполненных столбца: слово и перевод.`)
    return { text: word, translation }
  })
  const header = entries[0]
  if (['слово', 'word'].includes(header.text.toLowerCase()) &&
    ['перевод', 'translation'].includes(header.translation.toLowerCase())) entries.shift()
  if (!entries.length) throw new Error('После заголовка добавьте хотя бы одно слово с переводом.')
  return entries
}
