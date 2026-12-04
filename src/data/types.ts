export type Pair = { text: string; translation: string }

export type Topic = { id: string; title: string; icon: string }

export type AntonymPair = {
  id: string
  first: Pair
  second: Pair
  context?: string
}

export type AntonymGroup = Topic & { pairs: AntonymPair[] }

export type Word = Pair & {
  id: string
  pos: string
  topic: string
  rank: number | null
}

export type Lesson = {
  id: string
  title: string
  goal: string
  ruleTitle: string
  rule: string
  examples: Pair[]
  drills: { prompt: string; answer: string; choices: string[]; explanation: string }[]
  topic: string
  dialogue: Pair[]
  task: string
}

export type Unit = { id: string; level: string; title: string; icon: string; lessons: Lesson[] }

export type Course = {
  id: string
  name: string
  nativeName: string
  locale: string
  flag: string
  description: string
  topics: Topic[]
  units: Unit[]
  antonyms: AntonymGroup[]
  wordCount: number
  verbCount: number
  loadWords: () => Promise<Word[]>
}

export function pairs(source: string): Pair[] {
  return source.trim().split('\n').map((line) => {
    const [text, translation] = line.trim().split('|')
    return { text, translation }
  })
}
