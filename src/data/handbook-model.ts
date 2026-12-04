import { pairs, type Pair } from './types'

export type HandbookSource = { title: string; url: string }
export type HandbookTable = {
  caption: string
  columns: { label: string; language?: string }[]
  rows: readonly (readonly string[])[]
}

export type HandbookBlock =
  | { kind: 'text'; paragraphs: string[] }
  | { kind: 'heading'; title: string }
  | { kind: 'table'; table: HandbookTable }
  | { kind: 'examples'; examples: Pair[] }
  | { kind: 'check'; questions: string[]; answers: string[] }
  | { kind: 'conjugations' }

export type HandbookChapter<SourceId extends string = string> = {
  id: string
  title: string
  level: string
  blocks: HandbookBlock[]
  sources?: SourceId[]
  lesson?: { id: string; title: string }
}

export type HandbookData = {
  title: string
  chapters: HandbookChapter[]
  sources: Record<string, HandbookSource>
  bibliography: (HandbookSource & { note: string })[]
  books: { level: string; items: (HandbookSource & { note: string })[] }[]
  readings: { level: string; title: string; paragraphs: string[]; vocabulary: Pair[];
    translation: string; questions: string[]; answers: string[]; task: string }[]
  conjugations: {
    pronouns: readonly string[]
    columns: readonly string[]
    verbs: readonly { infinitive: string; meaning: string; forms: readonly (readonly string[])[] }[]
  }
}

export const text = (...paragraphs: string[]): HandbookBlock => ({ kind: 'text', paragraphs })
export const heading = (title: string): HandbookBlock => ({ kind: 'heading', title })
export const examples = (source: string): HandbookBlock => ({ kind: 'examples', examples: pairs(source) })
export const tableFor = (language: string) => (caption: string, headers: string[], rows: string, targetColumns: number[] = []): HandbookBlock => ({
  kind: 'table',
  table: {
    caption,
    columns: headers.map((label, index) => ({ label, language: targetColumns.includes(index) ? language : undefined })),
    rows: rows.trim().split('\n').map((row) => row.trim().split('|')),
  },
})
export const check = (...items: [string, string][]): HandbookBlock => ({
  kind: 'check', questions: items.map(([question]) => question), answers: items.map(([, answer]) => answer),
})
