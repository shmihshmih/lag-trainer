import { pairs, type Course, type Lesson } from './types'

type StarterLesson = { id: string; title: string; rule: string; vocabulary: string; dialogue: string; task: string }

function starter(id: string, name: string, nativeName: string, locale: string, flag: string, content: StarterLesson[]): Course {
  const words = content.flatMap((item) => pairs(item.vocabulary).map((pair) => ({
    ...pair, id: id + '-' + pair.text, pos: '', topic: item.id, rank: null,
  })))
  const lessons: Lesson[] = content.map((item) => {
    const examples = pairs(item.vocabulary)
    return {
      id: item.id, title: item.title, topic: item.id, goal: item.task, ruleTitle: item.title, rule: item.rule,
      examples: examples.slice(0, 4), dialogue: pairs(item.dialogue), task: item.task,
      drills: examples.slice(0, 4).map(({ text, translation }, index) => ({
        prompt: 'Выберите перевод: «' + translation + '»', answer: text,
        choices: [text, examples[(index + 1) % examples.length].text, examples[(index + 2) % examples.length].text],
        explanation: text + ' означает «' + translation + '».',
      })),
    }
  })
  return {
    id, name, nativeName, locale, flag, description: 'Первые фразы для повседневного общения.',
    units: [{ id: 'basics', level: 'A1', title: 'Первые шаги', icon: 'sparkles', lessons }],
    topics: content.map((item) => ({ id: item.id, title: item.title, icon: 'messages' })),
    antonyms: [], wordCount: words.length, verbCount: 0, loadWords: async () => words,
  }
}

export const starterCourses = [
  starter('fr', 'Французский', 'Français', 'fr-FR', '🇫🇷', [
    { id: 'greetings', title: 'Знакомство', rule: 'Bonjour уместно в дневное время, в том числе в магазине. Salut подходит для неформального общения. Чтобы назвать имя, используют Je m’appelle. Для вежливого обращения пригодится vous.',
      vocabulary: `Bonjour !|Здравствуйте!
      Salut !|Привет!
      Je m’appelle Alex.|Меня зовут Алекс.
      Comment vous appelez-vous ?|Как вас зовут?
      Enchanté !|Приятно познакомиться!
      Au revoir !|До свидания!`,
      dialogue: `Bonjour ! Comment vous appelez-vous ?|Здравствуйте! Как вас зовут?
      Je m’appelle Alex. Et vous ?|Меня зовут Алекс. А вас?`, task: 'Поздоровайтесь, представьтесь и задайте встречный вопрос.' },
    { id: 'cafe', title: 'В кафе', rule: 'Je voudrais звучит вежливо при заказе. Запоминайте существительное с артиклем: un café, une salade. Перед словом на гласную определённый артикль часто сокращается до l’: l’addition.',
      vocabulary: `un café|чашка кофе
      un thé|чашка чая
      une salade|салат
      de l’eau|вода
      L’addition, s’il vous plaît.|Счёт, пожалуйста.
      Je voudrais un café.|Я бы хотел чашку кофе.`,
      dialogue: `Je voudrais un café, s’il vous plaît.|Я бы хотел чашку кофе, пожалуйста.
      Et avec ça ?|И что-нибудь ещё?
      Une salade, merci.|Салат, спасибо.`, task: 'Закажите напиток и блюдо, используя Je voudrais.' },
  ]),
  starter('es', 'Испанский', 'Español', 'es-ES', '🇪🇸', [
    { id: 'greetings', title: 'Знакомство', rule: 'Hola подходит для приветствия, Buenos días — для доброго утра. Обычно представляются через Me llamo. В обычном обращении на ты спрашивают ¿Cómo te llamas? Начальный перевёрнутый вопросительный знак обязателен на письме.',
      vocabulary: `¡Hola!|Привет!
      ¡Buenos días!|Доброе утро!
      Me llamo Alex.|Меня зовут Алекс.
      ¿Cómo te llamas?|Как тебя зовут?
      Mucho gusto.|Приятно познакомиться.
      Hasta luego.|До встречи.`,
      dialogue: `¡Hola! ¿Cómo te llamas?|Привет! Как тебя зовут?
      Me llamo Alex. Mucho gusto.|Меня зовут Алекс. Приятно познакомиться.`, task: 'Сыграйте короткий диалог знакомства.' },
    { id: 'cafe', title: 'В кафе', rule: 'Чтобы сделать простой заказ, назовите предмет и добавьте por favor. Артикль зависит от рода: un café, una ensalada. В единственном числе agua с определённым артиклем — el agua, с неопределённым часто un agua.',
      vocabulary: `un café|чашка кофе
      un té|чашка чая
      una ensalada|салат
      un vaso de agua|стакан воды
      La cuenta, por favor.|Счёт, пожалуйста.
      Un café, por favor.|Чашку кофе, пожалуйста.`,
      dialogue: `Un café, por favor.|Чашку кофе, пожалуйста.
      ¿Algo más?|Что-нибудь ещё?
      Un vaso de agua, gracias.|Стакан воды, спасибо.`, task: 'Закажите напиток и скажите спасибо.' },
  ]),
]
