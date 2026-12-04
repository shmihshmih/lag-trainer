import stats from './generated/tr-stats.json'
import { turkishUnits } from './turkish-lessons'
import { turkishAntonyms } from './turkish-antonyms'
import { starterCourses } from './starters'
import { englishCourse } from './english-course'
import { pairs, type Course, type Word } from './types'

const topics = [
  { id: 'greetings', title: 'Первые фразы', icon: 'messages' },
  { id: 'people', title: 'Люди и семья', icon: 'users' },
  { id: 'food', title: 'Еда и кафе', icon: 'coffee' },
  { id: 'home', title: 'Дом и покупки', icon: 'home' },
  { id: 'city', title: 'Город и поездки', icon: 'map' },
  { id: 'time', title: 'Числа и время', icon: 'calendar' },
  { id: 'verbs', title: 'Глаголы', icon: 'activity' },
  { id: 'nature', title: 'Природа и погода', icon: 'leaf' },
  { id: 'health', title: 'Здоровье', icon: 'heart' },
  { id: 'work', title: 'Работа и учёба', icon: 'briefcase' },
  { id: 'common', title: 'Общая лексика', icon: 'book' },
]

const thematic: Record<string, string> = {
  greetings: `merhaba|привет; здравствуйте
  günaydın|доброе утро
  iyi akşamlar|добрый вечер
  iyi geceler|спокойной ночи
  selam|привет (неформально)
  teşekkür ederim|спасибо
  lütfen|пожалуйста (при просьбе)
  affedersiniz|извините
  buyurun|пожалуйста; прошу
  nasılsın?|как ты?
  nasılsınız?|как вы?
  iyiyim|у меня всё хорошо
  memnun oldum|приятно познакомиться
  benim adım…|меня зовут…
  görüşürüz|увидимся
  hoşça kal|до свидания (тому, кто остаётся)
  güle güle|до свидания (тому, кто уходит)
  anlamıyorum|я не понимаю
  tekrar eder misiniz?|можете повторить?
  daha yavaş, lütfen|медленнее, пожалуйста
  Türkçe öğreniyorum|я учу турецкий`,
  people: `aile|семья
  anne|мама
  baba|папа
  abla|старшая сестра
  ağabey|старший брат
  kardeş|брат или сестра
  çocuk|ребёнок
  bebek|малыш
  arkadaş|друг
  komşu|сосед
  doktor|врач
  öğretmen|учитель
  nerelisiniz?|откуда вы?`,
  food: `çay|чай
  kahve|кофе
  su|вода
  ekmek|хлеб
  peynir|сыр
  yumurta|яйцо
  elma|яблоко
  çorba|суп
  mercimek|чечевица
  tavuk|курица
  sebze|овощ
  tatlı|десерт; сладкий
  kahvaltı|завтрак
  menü|меню
  hesap|счёт; расчёт
  afiyet olsun|приятного аппетита
  hesabı alabilir miyim?|можно счёт?`,
  home: `ev|дом
  oda|комната
  mutfak|кухня
  masa|стол
  sandalye|стул
  pencere|окно
  kapı|дверь
  anahtar|ключ
  çanta|сумка
  ayakkabı|обувь
  ucuz|дешёвый
  pahalı|дорогой
  bu ne kadar?|сколько это стоит?`,
  city: `otobüs|автобус
  durak|остановка
  tren|поезд
  metro|метро
  bilet|билет
  sokak|улица
  otel|гостиница
  havaalanı|аэропорт
  harita|карта
  sağ|правый; правая сторона
  sol|левый; левая сторона
  düz|прямой; прямо
  yakın|близкий; близко
  uzak|далёкий; далеко
  metro nerede?|где метро?`,
  time: `bir|один
  iki|два
  üç|три
  dört|четыре
  beş|пять
  altı|шесть
  yedi|семь
  sekiz|восемь
  dokuz|девять
  on|десять
  yirmi|двадцать
  yüz|сто
  bugün|сегодня
  yarın|завтра
  dün|вчера
  şimdi|сейчас
  hafta|неделя
  saat kaç?|который час?`,
  verbs: `olmak|быть; становиться
  yapmak|делать
  etmek|делать (в составных глаголах)
  gitmek|идти; ехать; уходить
  gelmek|приходить; приезжать
  almak|брать; покупать
  vermek|давать
  istemek|хотеть; просить
  bilmek|знать; уметь
  demek|сказать; значить
  söylemek|сказать; произнести
  görmek|видеть
  bakmak|смотреть
  yemek|есть; кушать
  içmek|пить
  çalışmak|работать; заниматься
  öğrenmek|узнавать; изучать
  okumak|читать; учиться
  yazmak|писать
  konuşmak|говорить
  dinlemek|слушать
  beklemek|ждать
  anlamak|понимать
  sevmek|любить
  yürümek|идти пешком
  açmak|открывать
  kapatmak|закрывать
  uyumak|спать
  başlamak|начинать
  bitirmek|заканчивать`,
  nature: `hava|погода; воздух
  yağmur|дождь
  kar|снег
  rüzgâr|ветер
  güneş|солнце
  deniz|море
  ağaç|дерево
  kedi|кошка
  köpek|собака
  kuş|птица`,
  health: `baş|голова
  el|рука; кисть
  göz|глаз
  ağrı|боль
  ilaç|лекарство
  eczane|аптека
  hastane|больница
  yorgun|уставший
  hasta|больной; пациент
  geçmiş olsun|поправляйтесь; скорейшего выздоровления`,
  work: `iş|работа; дело
  okul|школа
  ders|урок
  kitap|книга
  defter|тетрадь
  öğrenci|учащийся; студент
  toplantı|совещание; встреча
  bilgisayar|компьютер
  soru|вопрос
  cevap|ответ`,
  common: `evet|да
  hayır|нет (ответ)
  tamam|хорошо; договорились
  var|есть; имеется
  yok|нет; отсутствует
  değil|не; не является
  ben|я
  sen|ты
  o|он; она; оно; тот
  biz|мы
  siz|вы
  onlar|они
  ne|что
  kim|кто
  nasıl|как
  nerede|где
  neden|почему`,
}

const curated: Word[] = Object.entries(thematic).flatMap(([topic, source]) => pairs(source).map((pair) => ({
  ...pair, id: 'tr-' + pair.text.toLocaleLowerCase('tr'), topic,
  pos: topic === 'verbs' ? 'verb' : pair.text.includes(' ') ? 'phrase' : '',
  rank: null,
})))

const turkish: Course = {
  id: 'tr', name: 'Турецкий', nativeName: 'Türkçe', locale: 'tr-TR', flag: '🇹🇷',
  description: 'От первых фраз до повседневных диалогов.',
  topics, units: turkishUnits, antonyms: turkishAntonyms, wordCount: stats.words, verbCount: stats.verbs,
  async loadWords() {
    const { default: imported } = await import('./generated/tr-words.json')
    const byId = new Map(imported.map((word) => [word.id, word]))
    const corrections = curated.map((word) => {
      const base = byId.get(word.id)
      byId.delete(word.id)
      return { ...word, pos: word.pos || base?.pos || '', rank: base?.rank ?? null }
    })
    return [...corrections, ...byId.values()]
  },
}

export const courses = [turkish, englishCourse, ...starterCourses]
