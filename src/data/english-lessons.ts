import { lesson } from './lesson'
import type { Unit } from './types'

export const englishUnits: Unit[] = [
  {
    id: 'basics', level: 'A1', title: 'Первые фразы', icon: 'sparkles',
    lessons: [
      lesson('greetings', 'Знакомство', 'greetings', 'Поздоровайтесь, представьтесь и спросите имя собеседника.',
        'Местоимения и глагол be', 'В английском обычно требуется подлежащее, даже если его можно опустить в русском. С I используется am, с he/she/it — is, с you/we/they — are. При знакомстве в речи часто звучат сокращения I’m, you’re и what’s.',
        `Hello!|Здравствуйте!
         Good morning!|Доброе утро!
         I’m Alex.|Я Алекс.
         What’s your name?|Как вас зовут?`,
        `I ___ Alex.|am|is|are|С I употребляется am.
         What ___ your name?|is|am|are|Name — единственное число.
         You ___ in my class.|are|am|is|You сочетается с are.
         Как сказать «приятно познакомиться»?|Nice to meet you.|See you tomorrow.|What time is it?|Nice to meet you — фраза при знакомстве.`,
        `Hello! I’m Alex. What’s your name?|Здравствуйте! Я Алекс. Как вас зовут?
         I’m Sam. Nice to meet you.|Я Сэм. Приятно познакомиться.
         Nice to meet you too.|Мне тоже приятно.`,
        'Назовите имя и город. Затем задайте собеседнику два вопроса о нём.'),
      lesson('alphabet', 'Алфавит и чтение по буквам', 'greetings', 'Продиктуйте имя и различите несколько частых звуков.',
        'Названия букв и звуки', 'Название буквы помогает продиктовать слово: имя Sam начинается с S /es/. Внутри слова буква может обозначать другой звук. Сравните A /eɪ/ в алфавите и /æ/ в cat. Сочетание th звучит по-разному в thin и this. Полная таблица букв находится в справочнике.',
        `Could you spell that?|Можете произнести это по буквам?
         A as in apple.|A, как в слове apple.
         My last name is Bell.|Моя фамилия Белл.
         Is that B or D?|Это B или D?`,
        `Какое слово начинается со звука /ʃ/?|ship|chip|sip|Сочетание sh в ship передаёт /ʃ/.
         В каком слове буква c звучит как /s/?|city|cat|cup|Перед i буква c часто звучит как /s/.
         Что значит Could you spell that?|Можете произнести это по буквам?|Можете повторить перевод?|Где вы живёте?|Spell значит назвать последовательность букв.
         Выберите слово со звуком /θ/.|thin|this|tin|В thin звук /θ/ глухой, в this — звонкий /ð/.`,
        `What’s your last name?|Как ваша фамилия?
         Bell. B, E, L, L.|Белл. B, E, L, L.
         Thank you.|Спасибо.`,
        'Запишите имя, фамилию и город. Проговорите каждое слово по буквам, используя таблицу.'),
      lesson('articles', 'Предметы, артикли и множественное число', 'home', 'Опишите вещи вокруг себя.',
        'A, an, the и формы множественного числа', 'A/an нужен при одном исчисляемом предмете, который вводится в разговор. Перед гласным звуком используйте an: an apple, an hour. Перед согласным звуком — a: a university. The указывает на предмет, понятный собеседнику. Множественное число часто образуется с -s/-es.',
        `a chair|стул
         an umbrella|зонт
         The chair is by the window.|Стул у окна.
         two boxes|две коробки`,
        `It’s ___ hour from here.|an|a|some|Hour начинается с гласного звука, h не произносится.
         I need ___ new bag.|a|an|many|New начинается с согласного звука.
         I bought a bag. ___ bag is blue.|The|An|Many|Сумка уже упомянута, поэтому the.
         Множественное число от box.|boxes|boxs|boxies|После x добавляем -es.`,
        `What’s in the box?|Что в коробке?
         An umbrella and two books.|Зонт и две книги.`,
        'Назовите пять предметов. В двух фразах сначала представьте предмет с a/an, затем уточните его с the.'),
      lesson('family', 'Семья и принадлежность', 'people', 'Расскажите о семье и скажите, кому принадлежит вещь.',
        'My, your, his, her и апостроф', 'Перед существительным ставьте my, your, his, her, its, our, their. Если существительное можно не повторять, используйте mine, yours, hers, ours, theirs. При владельце-существительном обычно подходит ’s: my sister’s bag.',
        `my sister|моя сестра
         their parents|их родители
         This is Emma’s bike.|Это велосипед Эммы.
         That coat is mine.|То пальто моё.`,
        `Anna is here. ___ brother is outside.|Her|She|Hers|Перед brother нужна форма her.
         The blue coat is ___.|mine|my|me|Без существительного используется mine.
         This is ___ phone. It belongs to Sam.|Sam’s|Sams|Sam|Апостроф с s обозначает владельца.
         This is my parents’ car. Чья машина?|моих родителей|моего друга|моя|Parents’ — принадлежность нескольким родителям.`,
        `Is this your bike?|Это твой велосипед?
         No, it’s my sister’s. Mine is green.|Нет, это велосипед моей сестры. Мой зелёный.`,
        'Назовите двух близких людей и скажите, кому принадлежат два предмета.'),
    ],
  },
  {
    id: 'daily-english', level: 'A1', title: 'Повседневная жизнь', icon: 'home',
    lessons: [
      lesson('routine', 'Привычки и Present Simple', 'verbs', 'Расскажите о своём обычном дне.',
        'I work, she works', 'Present Simple подходит для привычек и общих фактов. С he/she/it добавляйте -s, -es или меняйте согласную + y на -ies: work → works, watch → watches, study → studies. В отрицании и общем вопросе используйте do или does, после которых основной глагол стоит в начальной форме.',
        `I start work at nine.|Я начинаю работу в девять.
         Mia studies in the evening.|Мия занимается вечером.
         I don’t work on Sundays.|По воскресеньям я не работаю.
         Does he live here?|Он живёт здесь?`,
        `She ___ at eight every day.|starts|start|is start|При she в утверждении добавляем -s.
         He ___ watch TV in the morning.|doesn’t|don’t|isn’t|С he используем doesn’t и основу watch.
         ___ you study here?|Do|Does|Are|Для вопроса с you и обычным глаголом нужно do.
         Does Anna ___ this bus?|take|takes|taking|После does используется take.`,
        `What time do you get up?|Во сколько ты встаёшь?
         I usually get up at seven. My brother gets up later.|Обычно я встаю в семь. Мой брат встаёт позже.`,
        'Напишите четыре фразы о своём распорядке. Одну поставьте в отрицательную форму, затем задайте вопрос.'),
      lesson('questions', 'Вопросы и короткие ответы', 'common', 'Спросите о времени, месте и предпочтениях.',
        'Be, do и вопросительные слова', 'С am/is/are поменяйте местами be и подлежащее: Is she here? С обычным глаголом в Present Simple используйте do/does: Where does she live? Когда who само является подлежащим, do обычно не нужно: Who lives here?',
        `Are you ready?|Вы готовы?
         Where do you work?|Где вы работаете?
         What time does it open?|Во сколько это открывается?
         Who lives here?|Кто здесь живёт?`,
        `___ she at home?|Is|Does|Do|Глагол be сам выходит перед подлежащим.
         Where ___ your brother work?|does|is|do|Brother соответствует he, поэтому does.
         Who ___ in this room?|works|is work|working|Who спрашивает о подлежащем, поэтому works.
         Do you live nearby? — Yes, I ___.|do|am|does|Короткий ответ повторяет do.`,
        `What time does the library open?|Во сколько открывается библиотека?
         It opens at ten. Do you want to go together?|Она открывается в десять. Хочешь пойти вместе?`,
        'Составьте мини-интервью из четырёх вопросов. Используйте be, do, does и один вопрос с who.'),
      lesson('numbers-time', 'Числа, часы и даты', 'time', 'Назовите дату, цену и время встречи.',
        'At, on и in со временем', 'С точным временем употребляйте at, с днём или датой — on, с месяцем, годом или частью дня — in. Устойчиво at night. Перед every, last, next, this, today предлог обычно опускается. В британской записи 5 April — пятое апреля.',
        `at half past six|в половине седьмого
         on Friday|в пятницу
         in September|в сентябре
         forty pounds|сорок фунтов`,
        `The train leaves ___ nine.|at|on|in|Точное время требует at.
         We meet ___ Monday.|on|in|at|Перед днём недели ставьте on.
         My birthday is ___ July.|in|on|at|С месяцем используется in.
         Half past five — это…|5:30|4:30|5:15|Half past означает половину часа после названного часа.`,
        `What time shall we meet on Friday?|Во сколько встретимся в пятницу?
         At half past six, outside the station.|В половине седьмого перед вокзалом.`,
        'Назначьте встречу, указав день, дату, время и место.'),
      lesson('home', 'Дом и расположение вещей', 'home', 'Опишите комнату и найдите предметы.',
        'There is, there are и предлоги места', 'There is вводит один предмет или неисчисляемое вещество. There are вводит множественное число. Для вопроса перенесите is/are вперёд. In означает «внутри», on — «на поверхности», next to — «рядом с», between — «между».',
        `There is a table in the room.|В комнате есть стол.
         There are two chairs by the window.|У окна стоят два стула.
         Is there any water?|Есть вода?
         The keys are under the book.|Ключи под книгой.`,
        `There ___ two lamps here.|are|is|be|Two lamps — множественное число.
         ___ there a bathroom upstairs?|Is|Are|Does|Для a bathroom используем is there.
         The pen is ___ the bag (внутри).|in|on|at|In обозначает нахождение внутри.
         There ___ any chairs outside.|aren’t|isn’t|don’t|При множественном числе отрицание aren’t.`,
        `Where are my keys?|Где мои ключи?
         They’re on the table, next to the window.|Они на столе, рядом с окном.`,
        'Опишите свою комнату четырьмя предложениями с there is/are и предлогами места.'),
    ],
  },
  {
    id: 'around-town', level: 'A1', title: 'Город, кафе и покупки', icon: 'map',
    lessons: [
      lesson('cafe', 'В кафе', 'cafe', 'Вежливо закажите напиток и попросите счёт.',
        'Исчисляемые слова и some / any', 'Исчисляемое слово имеет единственное и множественное число: an apple, two apples. Water, milk и bread обычно неисчисляемые. Для количества можно назвать порцию: a glass of water. Some обычен в утверждениях и предложениях, any — в нейтральных вопросах и отрицаниях.',
        `Could I have a coffee, please?|Можно мне кофе, пожалуйста?
         some water|немного воды
         The bill, please.|Счёт, пожалуйста.
         We haven’t got any milk.|У нас нет молока.`,
        `I’d like ___ water, please.|some|a|many|Water здесь неисчисляемое.
         Are there ___ sandwiches?|any|a|much|В нейтральном вопросе с sandwiches подходит any.
         Как попросить счёт?|The bill, please.|I’m here at six.|What’s your name?|Bill — счёт за заказ.
         Выберите правильную порцию.|a glass of water|a glass of waters|an water|Glass делает количество исчисляемым.`,
        `Could I have a coffee, please?|Можно мне кофе, пожалуйста?
         Of course. Anything else?|Конечно. Что-нибудь ещё?
         Some water, please.|Воды, пожалуйста.`,
        'Закажите два напитка и блюдо. Спросите, есть ли нужный продукт, и попросите счёт.'),
      lesson('directions', 'Направления и инструкции', 'city', 'Спросите дорогу и объясните маршрут.',
        'Повелительная форма', 'Для инструкции берите начальную форму: turn, go, cross. Для запрета используется don’t + начальная форма. Чтобы вежливо спросить направление, используйте Excuse me, how do I get to…? Ahead означает «впереди», across from и opposite — «напротив».',
        `Go straight ahead.|Идите прямо.
         Turn left at the lights.|Поверните налево у светофора.
         Don’t cross here.|Не переходите здесь.
         The bank is opposite the station.|Банк напротив вокзала.`,
        `___ right after the bridge.|Turn|Turns|Turning|Инструкция начинается с начальной формы.
         ___ cross this road.|Don’t|Doesn’t|Not|Запрет строится с don’t.
         Opposite the station означает…|напротив вокзала|за вокзалом|внутри вокзала|Opposite — напротив.
         Excuse me, how do I get ___ the station?|to|at|in|Get to значит добраться до места.`,
        `Excuse me, how do I get to the station?|Извините, как пройти к вокзалу?
         Go straight on, then turn right at the lights.|Идите прямо, затем направо у светофора.`,
        'Объясните маршрут от дома до магазина тремя короткими инструкциями.'),
      lesson('shopping', 'Магазин и выбор', 'home', 'Спросите цену, размер и сравните товары.',
        'This, that, these и those', 'This/these относятся к близкому предмету, that/those — к более далёкому в контексте. В единственном числе употребляйте is, во множественном — are. One и ones могут заменять повторяющееся исчисляемое существительное.',
        `How much is this jacket?|Сколько стоит эта куртка?
         Can I try these on?|Можно это примерить?
         That one is cheaper.|Та дешевле.
         Do you have a larger size?|У вас есть размер побольше?`,
        `How much ___ these shoes?|are|is|do|Shoes — множественное число.
         ___ is my bag here.|This|These|Those|Один близкий предмет — this.
         ___ books over there are mine.|Those|That|This|Несколько далёких предметов — those.
         I’ll take the red ___. (про одну сумку)|one|ones|some|One заменяет один предмет.`,
        `Can I try this jacket on?|Можно примерить эту куртку?
         Of course. The changing room is over there.|Конечно. Примерочная вон там.`,
        'Спросите размер и цену двух вещей. Выберите одну фразой I’ll take …'),
      lesson('abilities', 'Умения и вежливые просьбы', 'common', 'Скажите, что умеете, и попросите о помощи.',
        'Can, can’t и could', 'После can и could используется начальная форма без to. Can обозначает умение, возможность или разрешение. Could в вопросе часто делает просьбу вежливее, а в рассказе о прошлом может обозначать общее умение.',
        `I can swim.|Я умею плавать.
         I can’t open the door.|Я не могу открыть дверь.
         Can I sit here?|Можно здесь сесть?
         Could you help me, please?|Вы могли бы мне помочь?`,
        `Can you ___ me?|help|to help|helps|После can идёт основа без to.
         I ___ speak French. I only know a few words.|can’t|can to|am not|Can’t выражает отсутствие умения.
         Вежливо попросите повторить.|Could you say that again?|You say that again?|Do you say that usually?|Could you выражает просьбу.
         When I was six, I ___ swim.|could|can|am able|Для общего умения в прошлом подходит could.`,
        `Could you speak more slowly, please?|Не могли бы вы говорить медленнее?
         Of course. Can you understand me now?|Конечно. Сейчас вы меня понимаете?`,
        'Скажите о двух своих умениях и одной трудности. Попросите собеседника повторить реплику.'),
    ],
  },
  {
    id: 'events', level: 'A2', title: 'События и планы', icon: 'calendar',
    lessons: [
      lesson('present-continuous', 'Сейчас и обычно', 'verbs', 'Отличите происходящее сейчас от привычного.',
        'Present Continuous и Present Simple', 'Для действия сейчас используйте am/is/are + -ing. Present Simple говорит о привычках и регулярных событиях. Некоторые глаголы состояния, например know, need и want, в обычном значении употребляются в Simple.',
        `I’m working from home today.|Сегодня я работаю из дома.
         I usually work in the office.|Обычно я работаю в офисе.
         What are you doing now?|Что ты сейчас делаешь?
         I know her name.|Я знаю её имя.`,
        `Listen! Someone ___ at the door.|is knocking|are knocking|knock|Listen указывает на действие сейчас.
         I usually ___ to work by bus.|go|am go|goes|Usually обозначает привычку, при I форма go.
         I ___ this word. Can you explain it?|don’t understand|am not understand|doesn’t understand|Обычная форма для состояния — don’t understand.
         We ___ at home this week.|are staying|is staying|stays|Временная ситуация с we — are staying.`,
        `Do you usually work at home?|Ты обычно работаешь дома?
         No, I usually go to the office, but I’m working at home today.|Нет, обычно я хожу в офис, но сегодня работаю дома.`,
        'Назовите две привычки, затем расскажите, что делаете иначе сегодня.'),
      lesson('past-simple', 'Past Simple и неправильные глаголы', 'time', 'Расскажите о вчерашнем дне.',
        'Yesterday I worked, then I went home', 'Past Simple описывает завершённое прошлое. Правильные глаголы получают -ed, неправильные учатся по формам: go → went, see → saw, take → took. После did/didn’t используйте начальную форму. Для be в прошедшем нужны was/were.',
        `I worked yesterday.|Я работал вчера.
         We went home early.|Мы ушли домой рано.
         She didn’t see the message.|Она не увидела сообщение.
         Were you at home?|Вы были дома?`,
        `Yesterday I ___ a new colleague.|met|meet|meeting|Meet в прошедшем — met.
         Did you ___ the film?|see|saw|seen|После did используется see.
         They ___ at home last night.|were|was|be|С they нужна форма were.
         She didn’t ___ her lunch.|finish|finished|finishing|После didn’t используется finish.`,
        `What did you do yesterday?|Что ты делал вчера?
         I went to the library and borrowed a book.|Я сходил в библиотеку и взял книгу.`,
        'Напишите четыре события вчерашнего дня. Используйте два неправильных глагола и одно отрицание.'),
      lesson('past-continuous', 'Past Continuous и фон событий', 'time', 'Покажите, что происходило в момент другого события.',
        'Was/were + -ing', 'Past Continuous показывает действие в процессе в прошлый момент: I was reading at eight. Past Simple подходит для отдельного события: the phone rang. Когда действие служит фоном, удобно соединять формы с when или while.',
        `I was reading when the phone rang.|Я читал, когда зазвонил телефон.
         They were waiting outside.|Они ждали на улице.
         While she was cooking, I set the table.|Пока она готовила, я накрыл на стол.
         What were you doing at seven?|Что вы делали в семь?`,
        `I ___ writing at six.|was|were|am|С I в прошедшем используется was.
         They ___ waiting when I arrived.|were|was|did|С they нужна форма were.
         The lights went out while we ___ dinner.|were having|was have|did having|Фоном служит were having.
         I was walking home when I ___ my neighbour.|saw|seeing|was see|Встреча — отдельное событие, подходит saw.`,
        `What were you doing when the lights went out?|Что ты делал, когда отключили свет?
         I was cooking dinner. Sam was reading.|Я готовил ужин. Сэм читал.`,
        'Опишите неожиданное событие и два действия, которые шли к этому моменту.'),
      lesson('future', 'Планы и будущее', 'time', 'Назовите намерение, договорённость и обещание.',
        'Will, going to и договорённости', 'Will подходит для решений в момент речи, обещаний и многих прогнозов. Be going to обозначает уже сформированное намерение или прогноз по признакам. Present Continuous часто употребляется для конкретной договорённости. Present Simple используется в расписаниях.',
        `I’ll call you tonight.|Я позвоню тебе вечером.
         We’re going to paint the room.|Мы собираемся покрасить комнату.
         I’m meeting Anna at six.|Я встречаюсь с Анной в шесть.
         The train leaves at eight.|Поезд отправляется в восемь.`,
        `I’ve decided to study English. I ___ start next week.|am going to|going to|am go to|Оформленное намерение строится с am going to.
         The phone is ringing. I ___ get it.|will|am|do|Will подходит для решения в момент речи.
         Look at those clouds! It is going ___ rain.|to|for|at|После going to используется начальная форма.
         The timetable says the bus ___ at nine.|leaves|leaving|leave|В расписании можно использовать Present Simple, bus соответствует it.`,
        `Are you free on Saturday?|Ты свободен в субботу?
         I’m meeting Sam at noon, but I’ll call you afterwards.|В полдень встречаюсь с Сэмом, но потом позвоню тебе.`,
        'Запишите одно намерение и одну договорённость на неделю. Затем добавьте обещание.'),
    ],
  },
  {
    id: 'experience', level: 'A2', title: 'Опыт, сравнения и советы', icon: 'messages',
    lessons: [
      lesson('present-perfect', 'Present Perfect и опыт', 'travel', 'Спросите, где человек бывал и что уже сделал.',
        'Have/has + past participle', 'Present Perfect связывает прошлое с настоящим: опыт, результат или ещё продолжающийся период. Используются have/has + причастие: have seen, has finished. С закончившимся временем вроде yesterday или in 2024 обычно выбирайте Past Simple.',
        `Have you ever been to York?|Ты когда-нибудь был в Йорке?
         I’ve just sent the email.|Я только что отправил письмо.
         She hasn’t arrived yet.|Она ещё не приехала.
         We went there last year.|Мы ездили туда в прошлом году.`,
        `Have you ever ___ to London?|been|was|be|После have нужна третья форма been.
         I ___ her yesterday.|saw|have seen|see|Yesterday обозначает завершённое прошлое.
         Mia ___ finished the report.|has|have|did|С Mia используется has finished.
         I haven’t finished ___.|yet|last week|yesterday|Yet подходит для результата, которого пока нет.`,
        `Have you ever been to Edinburgh?|Ты когда-нибудь был в Эдинбурге?
         Yes, I have. I went there last summer.|Да. Я ездил туда прошлым летом.`,
        'Задайте два вопроса о жизненном опыте и уточните время одного из событий через Past Simple.'),
      lesson('since-for', 'For, since и длительность', 'time', 'Расскажите, как давно продолжается ситуация.',
        'От точки или в течение периода', 'For вводит длительность, а since — точку отсчёта. Если ситуация продолжается сейчас, подходят have/has + V3 и, для многих действий, have/has been + -ing. Глаголы состояния вроде know обычно остаются в Present Perfect Simple.',
        `I’ve lived here for two years.|Я живу здесь два года.
         She’s known him since 2020.|Она знает его с 2020 года.
         We’ve been waiting for twenty minutes.|Мы ждём двадцать минут.
         How long have you had this bike?|Как давно у тебя этот велосипед?`,
        `We’ve been here ___ Monday.|since|for|during to|Monday — точка отсчёта.
         I’ve known her ___ five years.|for|since|ago|Five years — длительность.
         How long ___ you lived here?|have|did have|are|Продолжающаяся ситуация требует have lived.
         I’ve been ___ all morning.|working|worked|work|После have been в Continuous нужна форма working.`,
        `How long have you worked here?|Как давно вы здесь работаете?
         Since May. I’ve lived in this town for three years.|С мая. В этом городе я живу три года.`,
        'Расскажите, как давно вы живёте, учитесь и занимаетесь любимым делом. Сравните for и since.'),
      lesson('comparison', 'Сравнения и выбор', 'city', 'Сравните транспорт, маршруты и места.',
        'Cheaper, more comfortable и the best', 'Для коротких прилагательных часто подходят -er/-est, а для более длинных — more/most. При сравнении используйте than, со степенью превосходства часто the. Запомните good → better → best и bad → worse → worst.',
        `The bus is cheaper than the train.|Автобус дешевле поезда.
         This route is more convenient.|Этот маршрут удобнее.
         That is the fastest route.|Это самый быстрый маршрут.
         They are just as good.|Они столь же хороши.`,
        `The train is ___ than the bus.|faster|fastest|more fast than|Перед than нужна сравнительная степень faster.
         This is the ___ option.|best|better|most good|Превосходная форма от good — best.
         My room is as quiet ___ yours.|as|than|more|Равенство выражает as … as.
         This seat is ___ comfortable than that one.|more|most|comfortabler|Для comfortable нужна форма more.`,
        `Which route is cheaper?|Какой маршрут дешевле?
         The bus is cheaper, but the train is much faster.|Автобус дешевле, но поезд гораздо быстрее.`,
        'Сравните два города или два маршрута по трём признакам.'),
      lesson('advice', 'Советы, правила и необходимость', 'health', 'Дайте совет и сформулируйте правило.',
        'Should, must, have to и их отрицания', 'Should выражает совет, must — сильную необходимость, have to часто связано с внешним требованием. Mustn’t означает запрет, don’t have to — отсутствие необходимости. После should и must используется начальная форма без to.',
        `You should get some rest.|Тебе стоит отдохнуть.
         I have to be at work by nine.|Мне нужно быть на работе к девяти.
         You mustn’t park here.|Здесь нельзя парковаться.
         You don’t have to come early.|Вам необязательно приходить рано.`,
        `I’m tired. — You ___ get some rest.|should|should to|are should|После should стоит начальная форма.
         Visitors ___ touch the paintings. Это запрещено.|mustn’t|don’t have to|should to|Mustn’t выражает запрет.
         It’s optional. You ___ bring a notebook.|don’t have to|mustn’t|must|Optional означает, что обязанности нет.
         She ___ wear a uniform at work.|has to|have to|has wear|С she используется has to.`,
        `I have a headache. What should I do?|У меня болит голова. Что мне делать?
         You should take a break and drink some water.|Тебе стоит немного отдохнуть и выпить воды.`,
        'Напишите один совет, одно правило и одно дело, которое выполнять необязательно.'),
    ],
  },
  {
    id: 'connected-speech', level: 'A2', title: 'Связная речь и переход к B1', icon: 'book',
    lessons: [
      lesson('conditions', 'Условия и результаты', 'nature', 'Опишите закономерность и договоритесь о запасном плане.',
        'Zero и First Conditional', 'Для правила или закономерности используйте if + Present Simple и Present Simple. Для вероятного условия в будущем используйте if + Present Simple, а в главной части will, can или повелительную форму.',
        `If you heat ice, it melts.|Если нагревать лёд, он тает.
         If it rains, we’ll stay at home.|Если пойдёт дождь, останемся дома.
         Call me if you need help.|Позвони мне, если понадобится помощь.
         If the bus is late, we can walk.|Если автобус опоздает, можно пойти пешком.`,
        `If it ___ tomorrow, we’ll stay home.|rains|will rain|raining|В обычном условии после if используем Present Simple.
         If you heat water enough, it ___.|boils|boil|boiling|Для закономерности подходит Present Simple.
         If we miss the train, we ___ take a bus.|can|are|do|Модальный can показывает возможное решение.
         Call me if you ___ help.|need|will need|needs|С you при условии форма need.`,
        `Shall we go to the park tomorrow?|Пойдём завтра в парк?
         Yes. If it rains, we can go to the museum instead.|Да. Если пойдёт дождь, можем сходить в музей.`,
        'Запишите план и запасной вариант для двух разных условий.'),
      lesson('relative-clauses', 'Придаточные с who, which и that', 'people', 'Опишите человека, предмет и место.',
        'Уточнение внутри предложения', 'Who обычно относится к человеку, which — к предмету, where — к месту, that может относиться к человеку или предмету в определительном придаточном без запятых. Если относительное слово заменяет дополнение, его часто опускают. Если оно заменяет подлежащее, оставляйте его.',
        `She’s the teacher who helped me.|Это учительница, которая мне помогла.
         This is the book that I bought.|Это книга, которую я купил.
         This is the café where we met.|Это кафе, где мы познакомились.
         The café, which opened in May, is already popular.|Кафе, открывшееся в мае, уже популярно.`,
        `The woman ___ called you is here.|who|where|when|Who указывает на человека и является подлежащим called.
         That’s the park ___ we play football.|where|who|whose|Where относится к месту, где происходит действие.
         This is the chair ___ has a broken leg.|that|where|who|That заменяет подлежащее has.
         The book, ___ I borrowed yesterday, is short.|which|that|where|Между запятыми о предмете подходит which.`,
        `Is this the book you told me about?|Это книга, о которой ты мне рассказывал?
         Yes. It’s about a woman who moves to a small town.|Да. Она о женщине, которая переезжает в маленький город.`,
        'Опишите знакомого человека, нужный предмет и любимое место с помощью придаточных.'),
      lesson('passive', 'Пассивный залог', 'work', 'Опишите процесс, когда главное — действие или его результат.',
        'Be + past participle', 'В пассиве дополнение становится подлежащим. Время выражает be, а основной глагол принимает форму V3: is made, was made, will be made. Если исполнитель важен, его можно назвать после by.',
        `The tickets are sold online.|Билеты продают онлайн.
         The bridge was built in 1990.|Мост построили в 1990 году.
         The parcel will be delivered tomorrow.|Посылку доставят завтра.
         This picture was painted by my sister.|Эту картину написала моя сестра.`,
        `The doors ___ locked at eight every night.|are|is|do|Doors — множественное число, пассив в настоящем: are locked.
         The letter was ___ yesterday.|sent|send|sending|После was в пассиве нужна V3 sent.
         The room ___ be cleaned tomorrow.|will|was|has|Будущий пассив — will be cleaned.
         Who wrote it? It was written ___ Maya.|by|at|of|Исполнителя действия вводит by.`,
        `Where are these bags made?|Где делают эти сумки?
         They’re made in a small factory near Leeds.|Их делают на небольшой фабрике рядом с Лидсом.`,
        'Опишите, как доставляют заказ. Используйте две формы пассива и один пример с by.'),
      lesson('final-story', 'Итог: рассказ, планы и пересказ', 'travel', 'Составьте связный рассказ и перескажите сообщение.',
        'Связки, косвенная речь и проверка времени', 'First, then и finally выстраивают последовательность. Because вводит причину, а so показывает результат. В пересказе после said прошедшее согласование часто сдвигает форму: “I’m tired” → she said she was tired. Учитывайте, относится ли сказанное к настоящему моменту.',
        `First, we took the train.|Сначала мы поехали на поезде.
         It rained, so we stayed inside.|Шёл дождь, поэтому мы остались внутри.
         She said she was tired.|Она сказала, что устала.
         Next time, we’ll leave earlier.|В следующий раз мы отправимся раньше.`,
        `I stayed in ___ I felt tired.|because|so|although to|Because вводит причину.
         It was late, ___ we took a taxi.|so|because|if|So показывает следствие.
         “I’m tired,” said Maya. Maya said she ___ tired.|was|were|be|При пересказе прошлого am переходит в was.
         Yesterday we went out. Tomorrow we ___ stay home.|will|did|were|Will с основой здесь выражает будущее.`,
        `What happened on your trip?|Что случилось в поездке?
         We missed the train, so we took a bus. Next time we’ll leave earlier.|Мы опоздали на поезд, поэтому поехали на автобусе. В следующий раз выйдем раньше.`,
        'Расскажите о поездке или выходных в восьми фразах. Добавьте цитату собеседника и превратите её в косвенную речь.'),
    ],
  },
]
