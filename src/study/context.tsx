import { createContext, useContext } from 'react'
import type { CourseDetails } from '../api/graphql'
import { completeLesson, recordAnswer, replaceDictionaries, toggleSaved, type Progress } from './progress'
import { newPersonalId, type PersonalDictionary } from './personal-dictionaries'

export const StudyContext = createContext<{
  course: CourseDetails
  progress: Progress
  updateProgress: (update: (progress: Progress) => Progress) => Promise<void>
} | null>(null)

export function useStudy() {
  const context = useContext(StudyContext)
  if (!context) throw new Error('Для этой страницы требуется курс')
  const { course, progress, updateProgress } = context
  return {
    course, progress, base: '/' + course.id,
    lessons: course.units.flatMap((unit) => unit.lessons),
    save: (id: string) => updateProgress((value) => toggleSaved(value, id)),
    answer: (correct: boolean, word?: string) => updateProgress((value) => recordAnswer(value, correct, word)),
    complete: (id: string) => updateProgress((value) => completeLesson(value, id)),
    updateDictionaries: (change: (lists: PersonalDictionary[]) => PersonalDictionary[]) =>
      updateProgress((value) => {
        const lists = value.lexicon?.lists ?? []
        const updated = change(lists)
        return updated === lists ? value : replaceDictionaries(value, updated, newPersonalId())
      }),
  }
}
