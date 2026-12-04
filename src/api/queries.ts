import { queryOptions } from '@tanstack/react-query'
import type { WordFilters } from './graphql'
import type { Lexicon } from '../study/personal-dictionaries'

const api = () => import('./graphql')

export const catalogQuery = queryOptions({
  queryKey: ['catalog'],
  queryFn: () => api().then(({ readCatalog }) => readCatalog()),
  staleTime: Infinity,
})

export const courseQuery = (id: string) => queryOptions({
  queryKey: ['course', id],
  queryFn: () => api().then(({ readCourse }) => readCourse(id)),
  staleTime: Infinity,
})

export const wordsQuery = (id: string, filters: WordFilters, lexicon?: Lexicon) => queryOptions({
  queryKey: ['words', id, filters, lexicon?.revision],
  queryFn: () => api().then(({ readWords }) => readWords(id, filters, lexicon?.lists)),
  staleTime: Infinity,
})
