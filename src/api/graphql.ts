import { buildSchema, graphql } from 'graphql'
import { courses } from '../data/courses'
import type { Course, Word } from '../data/types'
import { personalPrefix, type PersonalDictionary } from '../study/personal-dictionaries'
import { searchKey } from '../study/search'
import schemaSource from './schema.graphql?raw'

const schema = buildSchema(schemaSource)
const wordsByCourse = new Map<string, Promise<Word[]>>()

export type WordFilters = {
  search?: string
  topic?: string
  ids?: string[]
  offset?: number
  limit?: number
}

type WordPage = { total: number; items: Word[] }
type WordContext = { course: string; lists: PersonalDictionary[] }
export type CourseInfo = Pick<Course, 'id' | 'name' | 'nativeName' | 'flag'>
export type CourseDetails = Omit<Course, 'loadWords'>

function loadCourseWords(course: Course) {
  let loading = wordsByCourse.get(course.id)
  if (!loading) {
    loading = course.loadWords().catch((error: unknown) => {
      wordsByCourse.delete(course.id)
      throw error
    })
    wordsByCourse.set(course.id, loading)
  }
  return loading
}

const rootValue = {
  courses: () => courses,
  course: ({ id }: { id: string }) => courses.find((course) => course.id === id),
  async words({ course: id, search, topic, ids, offset = 0, limit = 20 }: WordFilters & { course: string },
    context?: WordContext): Promise<WordPage> {
    const course = courses.find((item) => item.id === id)
    if (!course) return { items: [], total: 0 }

    const mine = context?.course === id ? context.lists : []
    const personalWords = mine.filter((list) => !topic || topic === list.id)
      .flatMap((list) => list.words.map((word): Word => ({ ...word, topic: list.id, pos: '', rank: null })))
    const builtIn = !topic?.startsWith(personalPrefix) && (!ids || ids.some((id) => !id.startsWith(personalPrefix)))
      ? await loadCourseWords(course) : []
    const words = [...builtIn, ...personalWords]
    const needle = searchKey(search?.trim() ?? '')
    const selected = ids ? new Set(ids) : undefined
    const matches = words.filter((word) => (!topic || topic === word.topic) &&
      (!selected || selected.has(word.id)) &&
      (!needle || searchKey(word.text).includes(needle) || searchKey(word.translation).includes(needle)))
    const start = Math.max(offset, 0)
    return { total: matches.length, items: matches.slice(start, start + Math.max(0, Math.min(120, limit))) }
  },
}

export async function executeGraphQL<T>(source: string, variableValues?: Record<string, unknown>, contextValue?: WordContext): Promise<T> {
  const result = await graphql({ schema, source, variableValues, rootValue, contextValue })
  if (result.errors?.length) throw new Error(result.errors.map((error) => error.message).join('\n'))
  return result.data as T
}

export const readCatalog = () => executeGraphQL<{ courses: CourseInfo[] }>(
  '{ courses { id name nativeName flag } }',
).then((result) => result.courses)

export const readCourse = (id: string) => executeGraphQL<{ course: CourseDetails | null }>(`
  query Course($id: ID!) {
    course(id: $id) {
      id name nativeName locale flag description wordCount verbCount
      topics { id title icon }
      antonyms { id title icon pairs { id first { text translation } second { text translation } context } }
      units {
        id level title icon
        lessons {
          id title goal ruleTitle rule topic task
          examples { text translation }
          dialogue { text translation }
          drills { prompt answer choices explanation }
        }
      }
    }
  }`, { id }).then((result) => result.course)

export const readWords = (course: string, filters: WordFilters, lists: PersonalDictionary[] = []) => executeGraphQL<{ words: WordPage }>(`
  query Words($course: ID!, $search: String, $topic: String, $ids: [ID!], $offset: Int, $limit: Int) {
    words(course: $course, search: $search, topic: $topic, ids: $ids, offset: $offset, limit: $limit) {
      total
      items { id text translation pos topic rank }
    }
  }`, { course, ...filters }, { course, lists }).then((result) => result.words)
