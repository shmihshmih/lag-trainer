import type { AntonymGroup } from './types'

export function group(id: string, title: string, icon: string, source: string): AntonymGroup {
  return {
    id, title, icon,
    pairs: source.trim().split('\n').map((line) => {
      const [first, firstTranslation, second, secondTranslation, context] = line.trim().split('|')
      return {
        id: first + '/' + second,
        first: { text: first, translation: firstTranslation },
        second: { text: second, translation: secondTranslation },
        context,
      }
    }),
  }
}
