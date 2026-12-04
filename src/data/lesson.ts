import { pairs, type Lesson } from './types'

export function lesson(
  id: string, title: string, topic: string, goal: string,
  ruleTitle: string, rule: string, examples: string, drills: string, dialogue: string, task: string,
): Lesson {
  return {
    id, title, topic, goal, ruleTitle, rule, examples: pairs(examples), dialogue: pairs(dialogue), task,
    drills: drills.trim().split('\n').map((line) => {
      const [prompt, answer, wrong1, wrong2, explanation] = line.trim().split('|')
      return { prompt, answer, choices: [answer, wrong1, wrong2], explanation }
    }),
  }
}
