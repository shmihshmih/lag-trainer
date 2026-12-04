import { describe, expect, it } from 'vitest'
import { appendEntries, editEntry, isLexicon, parseDictionaryImport, validateTitle } from './personal-dictionaries'
import { emptyProgress, parseProgress, recordAnswer, replaceDictionaries, toggleSaved } from './progress'

const listId = 'mine-' + 'a'.repeat(24)
const wordId = 'mine-' + 'b'.repeat(24)
const otherId = 'mine-' + 'c'.repeat(24)
const wall = { id: wordId, text: 'ışık', translation: 'свет' }
const list = { id: listId, title: 'В поездке', words: [wall] }

describe('personal dictionaries', () => {
  it('parses pasted tables and quoted semicolon or comma CSV with optional headers', () => {
    expect(parseDictionaryImport('\uFEFFСлово;Перевод\r\n\r\nbilet;билет\r\nçay;"чай; чайный напиток"')).toEqual([
      { text: 'bilet', translation: 'билет' }, { text: 'çay', translation: 'чай; чайный напиток' },
    ])
    expect(parseDictionaryImport('Word,Translation\nlight,"свет, ""освещение"""')).toEqual([
      { text: 'light', translation: 'свет, "освещение"' },
    ])
    expect(parseDictionaryImport(' gün \t день; сутки \n durak\tостановка ')).toEqual([
      { text: 'gün', translation: 'день; сутки' }, { text: 'durak', translation: 'остановка' },
    ])
  })

  it('rejects empty or malformed imports with a useful row number', () => {
    expect(() => parseDictionaryImport('')).toThrow('Вставьте список')
    expect(() => parseDictionaryImport('Слово;Перевод')).toThrow('После заголовка')
    expect(() => parseDictionaryImport('\nтолько слово')).toThrow('Строка 2')
    expect(() => parseDictionaryImport('bilet;билет\n\nçay; ')).toThrow('Строка 3')
    expect(() => parseDictionaryImport('bilet\tбилет\nçay;чай')).toThrow('Строка 2')
    expect(() => parseDictionaryImport('çay;"чай')).toThrow('Строка 1')
  })

  it('skips repeated spelling using the course locale and preserves IDs when editing', () => {
    const same = { id: otherId, text: ' IŞIK ', translation: 'освещение' }
    const newWord = { id: otherId, text: 'gün', translation: 'день' }
    expect(appendEntries([wall], [same, newWord, newWord], 'tr-TR')).toEqual({ words: [wall, newWord], added: 1 })
    expect(editEntry([wall], { ...wall, translation: 'свет, освещение' }, 'tr-TR'))
      .toEqual([{ ...wall, translation: 'свет, освещение' }])
    expect(() => editEntry([wall, newWord], { ...newWord, text: 'IŞIK' }, 'tr-TR')).toThrow('уже есть')
    expect(() => editEntry([wall], newWord, 'tr-TR')).toThrow('уже нет')
    expect(() => validateTitle('В ПОЕЗДКЕ', [list])).toThrow('уже есть')
  })

  it('persists new dictionaries alongside older progress and cleans up deleted words only', () => {
    let progress = replaceDictionaries(emptyProgress, [list], 'one')
    progress = toggleSaved(toggleSaved(progress, wordId), 'tr-ev')
    progress = recordAnswer(recordAnswer(progress, true, wordId), true, 'tr-ev')
    expect(parseProgress(JSON.stringify({ tr: progress, en: emptyProgress }))).toEqual({ tr: progress, en: emptyProgress })
    const removed = replaceDictionaries(progress, [], 'two')
    expect(removed.saved).toEqual(['tr-ev'])
    expect(Object.keys(removed.words)).toEqual(['tr-ev'])
    expect(removed.attempted).toBe(2)
    expect(toggleSaved(removed, wordId)).toBe(removed)
    expect(recordAnswer(removed, true, wordId).words).toEqual(removed.words)
    expect(isLexicon({ revision: 'bad', lists: [list, list] })).toBe(false)
    expect(parseProgress(JSON.stringify({ tr: { ...progress, lexicon: null } })).tr.saved).toEqual(['tr-ev'])
  })
})
