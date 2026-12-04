import type { HandbookData } from './handbook-model'

const loaders: Record<string, () => Promise<HandbookData>> = {
  tr: () => import('./turkish-handbook').then(({ turkishHandbook }) => turkishHandbook),
  en: () => import('./english-handbook').then(({ englishHandbook }) => englishHandbook),
}

export function handbookLoader(language: string) {
  return Object.hasOwn(loaders, language) ? loaders[language] : undefined
}
