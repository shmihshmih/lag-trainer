import stats from './generated/en-stats.json'
import { englishAntonyms } from './english-antonyms'
import { englishUnits } from './english-lessons'
import { pairs, type Course, type Word } from './types'

const topics = [
  { id: 'greetings', title: 'Первые фразы', icon: 'messages' },
  { id: 'people', title: 'Люди и семья', icon: 'users' },
  { id: 'cafe', title: 'Заказ в кафе', icon: 'coffee' },
  { id: 'food', title: 'Еда и напитки', icon: 'coffee' },
  { id: 'home', title: 'Дом и покупки', icon: 'home' },
  { id: 'city', title: 'Город и транспорт', icon: 'map' },
  { id: 'travel', title: 'Путешествия', icon: 'globe' },
  { id: 'time', title: 'Числа и время', icon: 'calendar' },
  { id: 'verbs', title: 'Глаголы', icon: 'activity' },
  { id: 'nature', title: 'Природа и погода', icon: 'leaf' },
  { id: 'health', title: 'Здоровье', icon: 'heart' },
  { id: 'work', title: 'Работа и учёба', icon: 'briefcase' },
  { id: 'common', title: 'Общая лексика', icon: 'book' },
]

const thematic: Record<string, string> = {
  greetings: `Hello!|Здравствуйте!
  Good morning!|Доброе утро!
  My name is Alex.|Меня зовут Алекс.
  What’s your name?|Как вас зовут?
  Nice to meet you.|Приятно познакомиться.
  See you later.|До встречи.
  Hi!|Привет!
  good afternoon|добрый день
  good evening|добрый вечер
  thank you|спасибо
  excuse me|извините, простите
  sorry|извините, прости
  How are you?|Как вы?
  I’m fine, thanks.|У меня всё хорошо, спасибо.
  Could you spell that?|Можете произнести по буквам?
  Could you say that again?|Можете повторить?
  Please speak more slowly.|Пожалуйста, говорите медленнее.`,
  people: `family|семья
  mother|мать
  father|отец
  parent|родитель
  sister|сестра
  brother|брат
  daughter|дочь
  son|сын
  child|ребёнок
  children|дети
  friend|друг
  neighbour|сосед, соседка
  colleague|коллега
  first name|имя
  last name|фамилия`,
  cafe: `a coffee|чашка кофе
  a tea|чашка чая
  some water|немного воды
  an apple|яблоко
  The bill, please.|Счёт, пожалуйста.
  Could I have a coffee, please?|Можно мне кофе, пожалуйста?
  Can I pay by card?|Можно заплатить картой?
  for here|здесь, в заведении
  to take away|навынос
  I’d like the soup, please.|Мне суп, пожалуйста.`,
  food: `bread|хлеб
  milk|молоко
  water|вода
  butter|масло
  cheese|сыр
  egg|яйцо
  apple|яблоко
  juice|сок
  rice|рис
  fruit|фрукты
  vegetable|овощ
  sandwich|сэндвич
  soup|суп
  breakfast|завтрак
  lunch|обед
  dinner|ужин`,
  home: `home|дом, жилище
  room|комната
  kitchen|кухня
  window|окно
  door|дверь
  chair|стул
  table|стол
  keys|ключи
  bag|сумка
  clothes|одежда
  jacket|куртка, пиджак
  shoes|туфли, обувь
  price|цена
  cheap|дешёвый
  expensive|дорогой
  changing room|примерочная`,
  city: `city|город
  street|улица
  station|станция, вокзал
  bus stop|автобусная остановка
  train|поезд
  bus|автобус
  traffic lights|светофор
  bridge|мост
  left|левый, налево
  right|правый, направо
  straight ahead|прямо вперёд
  opposite|напротив
  next to|рядом с
  library|библиотека
  pharmacy|аптека`,
  travel: `trip|поездка
  holiday|отпуск, каникулы
  airport|аэропорт
  ticket|билет
  platform|платформа
  luggage|багаж
  suitcase|чемодан
  passport|паспорт
  hotel|гостиница
  reservation|бронь
  single ticket|билет в одну сторону
  return ticket|билет туда и обратно
  a room for two|номер на двоих
  departure|отправление, вылет
  arrival|прибытие`,
  time: `one|один
  two|два
  three|три
  four|четыре
  five|пять
  six|шесть
  seven|семь
  eight|восемь
  nine|девять
  ten|десять
  twenty|двадцать
  forty|сорок
  hundred|сто
  morning|утро
  evening|вечер
  today|сегодня
  yesterday|вчера
  tomorrow|завтра
  next week|на следующей неделе
  half past six|половина седьмого
  a quarter to five|без четверти пять`,
  verbs: `be|быть, находиться
  have|иметь
  do|делать, выполнять
  make|делать, создавать
  go|идти, ехать
  come|приходить, приезжать
  get|получать, становиться
  give|давать
  take|брать, брать с собой
  know|знать
  think|думать
  want|хотеть
  need|нуждаться, нуждаться в чём-либо
  like|нравиться
  see|видеть
  look|смотреть
  hear|слышать
  listen|слушать
  say|говорить, произносить
  tell|рассказывать, сообщать
  speak|говорить, разговаривать
  ask|спрашивать, просить
  buy|покупать
  sell|продавать
  eat|есть
  drink|пить
  work|работать
  study|учиться, изучать
  learn|учиться, узнавать
  read|читать
  write|писать
  bring|приносить
  find|находить
  lose|терять, проигрывать
  put|класть, ставить
  leave|уходить, оставлять
  meet|встречать, знакомиться
  wait|ждать
  open|открывать
  close|закрывать
  start|начинать
  finish|заканчивать
  help|помогать
  understand|понимать`,
  nature: `weather|погода
  rain|дождь
  snow|снег
  wind|ветер
  cloud|облако
  sea|море
  river|река
  mountain|гора
  tree|дерево
  flower|цветок
  sunny|солнечный
  windy|ветреный`,
  health: `body|тело
  head|голова
  hand|кисть, рука
  tooth|зуб
  doctor|врач
  dentist|стоматолог
  hospital|больница
  medicine|лекарство
  appointment|приём, назначенная встреча
  headache|головная боль
  tired|уставший
  rest|отдых`,
  work: `job|работа, должность
  office|офис
  meeting|встреча, совещание
  computer|компьютер
  email|электронное письмо
  school|школа
  class|занятие, класс
  teacher|учитель
  student|учащийся, студент
  book|книга
  question|вопрос
  answer|ответ
  homework|домашняя работа`,
  common: `I|я
  you|ты, вы
  he|он
  she|она
  it|оно, это
  we|мы
  they|они
  yes|да
  no|нет
  not|не
  the|определённый артикль
  a|неопределённый артикль перед согласным звуком
  an|неопределённый артикль перед гласным звуком
  to|к, в направлении; показатель инфинитива
  this|этот, эта, это
  that|тот, та, то
  and|и
  but|но
  because|потому что
  so|так, поэтому
  in|в, внутри
  on|на
  at|у, в, при (в зависимости от контекста)
  good|хороший
  bad|плохой
  where|где, куда
  when|когда
  why|почему
  what|что, какой
  how|как`,
}

const curated = Object.entries(thematic).flatMap(([topic, source]) => pairs(source).map((pair) => ({
  ...pair, topic, pos: topic === 'verbs' ? 'verb' : pair.text.includes(' ') ? 'phrase' : '',
})))

export const englishCourse: Course = {
  id: 'en', name: 'Английский', nativeName: 'English', locale: 'en-GB', flag: '🇬🇧',
  description: 'От первых фраз до рассказов о событиях, планах и опыте.',
  topics, units: englishUnits, antonyms: englishAntonyms, wordCount: stats.words, verbCount: stats.verbs,
  async loadWords() {
    const { default: imported } = await import('./generated/en-words.json')
    const rows = imported as [string, string, string, string, number][]
    const byText = new Map(rows.map(([text, translation, pos, topic, rank]) => {
      const key = text.toLowerCase()
      return [key, { id: 'en-' + key, text, translation, pos, topic, rank }]
    }))
    const corrections: Word[] = curated.map((word) => {
      const key = word.text.toLowerCase()
      const base = byText.get(key)
      byText.delete(key)
      return { ...word, id: base?.id ?? 'en-' + word.text, rank: base?.rank ?? null, pos: word.pos || base?.pos || '' }
    })
    return [...corrections, ...byText.values()]
  },
}
