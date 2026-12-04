import { check, examples, heading, tableFor, text, type HandbookChapter, type HandbookData } from './handbook-model'
import { pairs } from './types'

const sources = {
  sounds: { title: 'Cambridge Dictionary · Символы IPA и произношение', url: 'https://dictionary.cambridge.org/help/phonetics.html' },
  grammar: { title: 'British Council · Грамматика A1–A2', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2' },
  verbs: { title: 'British Council · Verb phrases', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/verb-phrases' },
  intermediate: { title: 'British Council · Грамматика B1–B2', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2' },
  essential: { title: 'Raymond Murphy · Essential Grammar in Use', url: 'https://shop.cambridge.org/english/product/2700140113' },
  murphy: { title: 'Raymond Murphy · English Grammar in Use', url: 'https://shop.cambridge.org/english/product/2700199289' },
  cefr: { title: 'Совет Европы · Шкала уровней CEFR', url: 'https://www.coe.int/en/web/common-European-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale' },
}

const table = tableFor('en')
const chapters: HandbookChapter<keyof typeof sources>[] = [
  {
    id: 'alphabet', title: 'Алфавит и чтение', level: 'A1', sources: ['sounds'],
    lesson: { id: 'alphabet', title: 'Алфавит и чтение по буквам' },
    blocks: [
      text(
        'В английском алфавите 26 букв. В таблице приведены их британские названия. Название буквы пригодится, когда нужно продиктовать слово, фамилию или адрес. Произношение в слове от названия буквы часто отличается.',
        'Между косыми чертами стоят символы международного фонетического алфавита. Знак ˈ указывает на ударение в следующем слоге, а ː показывает долготу. Запоминайте написание и произношение нового слова вместе.',
      ),
      table('Английские буквы и их названия', ['Буква', 'Название', 'Пример', 'Перевод'], `
        A a|/eɪ/|apple|яблоко
        B b|/biː/|book|книга
        C c|/siː/|city|город
        D d|/diː/|door|дверь
        E e|/iː/|egg|яйцо
        F f|/ef/|fish|рыба
        G g|/dʒiː/|green|зелёный
        H h|/eɪtʃ/|house|дом
        I i|/aɪ/|ice|лёд
        J j|/dʒeɪ/|juice|сок
        K k|/keɪ/|key|ключ
        L l|/el/|lamp|лампа
        M m|/em/|milk|молоко
        N n|/en/|name|имя
        O o|/əʊ/|orange|апельсин
        P p|/piː/|paper|бумага
        Q q|/kjuː/|queen|королева
        R r|/ɑː/|rain|дождь
        S s|/es/|sea|море
        T t|/tiː/|table|стол
        U u|/juː/|umbrella|зонт
        V v|/viː/|visit|посещать
        W w|/ˈdʌb.əl.juː/|water|вода
        X x|/eks/|box|коробка
        Y y|/waɪ/|yes|да
        Z z|/zed/|zoo|зоопарк
      `, [0, 1, 2]),
      table('Звуки, которые стоит различать', ['Звуки', 'Пара слов', 'Подсказка'], `
        /ɪ/ и /iː/|ship / sheep|Различаются положением языка и долготой.
        /æ/ и /ʌ/|hat / hut|Для /æ/ челюсть открыта, язык ближе к передней части рта.
        /θ/ и /ð/|thin / this|Кончик языка у верхних зубов. В /ð/ добавляется голос.
        /w/ и /v/|wine / vine|В /w/ округляйте губы. Для /v/ верхние зубы касаются нижней губы.
        /ʃ/ и /tʃ/|shop / chop|Sh часто передаёт /ʃ/, ch часто передаёт /tʃ/.
        /n/ и /ŋ/|sin / sing|В sing задняя часть языка поднимается. В конце отдельного g обычно нет.
        /ə/|about|Слабый безударный гласный, обычно короткий и нейтральный.
      `, [0, 1]),
      text(
        'Конечная немая e часто сопровождает изменение предыдущей гласной: cap → cape, kit → kite. У этого шаблона много исключений, например have. C перед e, i, y часто звучит как /s/, как в centre и city. Одно и то же сочетание букв может читаться по-разному, как ea в head и team.',
        'В материалах курса используется британский вариант. В американском название Z обычно /ziː/, а r в car обычно произносится. Различия произношения и написания встречаются и внутри каждого варианта.',
      ),
      check(['Назовите по буквам имя Sam.', 'S /es/, A /eɪ/, M /em/.'], ['Где звук /ð/: thin или this?', 'В this. В thin слышно глухое /θ/.']),
    ],
  },
  {
    id: 'sentence', title: 'Порядок слов, местоимения и be', level: 'A1', sources: ['grammar'],
    lesson: { id: 'greetings', title: 'Знакомство' },
    blocks: [
      text(
        'В простом утверждении обычный порядок — подлежащее, глагол, дополнение. I read books every day означает «я читаю книги каждый день». Подлежащее обычно явно названо. О погоде и времени используется безличное it: It’s cold. It’s seven o’clock.',
        'У вопроса с be глагол идёт перед подлежащим: Are you ready? У отрицания not следует после be: She isn’t ready. С обычным глаголом в Present Simple вопрос строится с do или does: Do you work here? После does форма work сохраняется.',
      ),
      table('Личные и притяжательные формы', ['Кто?', 'Кого? Кому?', 'Чей перед предметом?', 'Чей без предмета?', 'Be сейчас', 'Be в прошлом'], `
        I|me|my|mine|am|was
        you|you|your|yours|are|were
        he|him|his|his|is|was
        she|her|her|hers|is|was
        it|it|its|—|is|was
        we|us|our|ours|are|were
        they|them|their|theirs|are|were
      `, [0, 1, 2, 3, 4, 5]),
      examples(`This is my bag. That one is yours.|Это моя сумка. Та — твоя.
        I know her, but she doesn’t know me.|Я знаю её, но она меня не знает.
        There are two chairs by the window.|У окна стоят два стула.
        Are you tired? — Yes, I am.|Вы устали? — Да.`),
      text('Для принадлежности также подходит ’s: Emma’s bike. После обычного множественного на -s ставьте апостроф без дополнительной s: my parents’ car. В сокращении it’s означает it is или it has. Притяжательное its пишется без апострофа.'),
      check(['Как спросить «Она дома?»', 'Is she at home? Be стоит перед she.'], ['Как сказать «Этот велосипед мой»?', 'This bike is mine. Mine заменяет my bike.']),
    ],
  },
  {
    id: 'articles', title: 'Артикли, существительные и количество', level: 'A1–A2', sources: ['grammar'],
    lesson: { id: 'articles', title: 'Предметы, артикли и множественное число' },
    blocks: [
      table('Как выбрать артикль', ['Форма', 'Когда употреблять', 'Пример'], `
        a / an|Один исчисляемый предмет, впервые упомянутый или названный как представитель группы.|I bought a book.
        a / an|Выбор по первому звуку, включая прилагательное.|an old book, an hour, a university
        the|Собеседнику понятно, о каком конкретном предмете речь.|The book is on the desk.
        Без артикля|О множестве или веществе в целом.|Books help me learn. Water is important.
      `, [0, 2]),
      text(
        'Обычное множественное число: book → books, class → classes, city → cities. После гласной перед y сохраняйте y: day → days. Частые исключения учите парами: child → children, person → people, man → men, tooth → teeth, foot → feet.',
        'Water, advice, information, luggage и furniture обычно неисчисляемы. Количество можно выразить через меру: a glass of water, a piece of advice. Некоторые слова меняют значение по контексту: coffee как напиток и two coffees как две порции.',
      ),
      table('Слова количества', ['Форма', 'С чем сочетается', 'Пример'], `
        some / any|С неисчисляемыми и множественными. Some часто в утверждениях и предложениях, any в нейтральных вопросах и отрицаниях.|some bread / any apples
        much / many|Much с неисчисляемым, many со множественным исчисляемым.|How much milk? How many chairs?
        a lot of|С обоими типами в обычной речи.|a lot of time / a lot of books
        a few / a little|A few с исчисляемым, a little с неисчисляемым. Оба означают «немного».|a few days / a little water
        few / little|Без a часто подчёркивают, что количества не хватает.|few options / little time
      `, [0, 2]),
      check(['Выберите a или an перед hour.', 'An hour. Первый звук гласный.'], ['Исправьте two advices.', 'Two pieces of advice. Слово advice обычно неисчисляемое.']),
    ],
  },
  {
    id: 'time-place', title: 'Числа, даты, время и предлоги', level: 'A1–A2', sources: ['grammar'],
    lesson: { id: 'numbers-time', title: 'Числа, часы и даты' },
    blocks: [
      table('Числа, которые удобно выучить первыми', ['Число', 'Английский', 'Число', 'Английский'], `
        0|zero|10|ten
        1|one|11|eleven
        2|two|12|twelve
        3|three|13|thirteen
        4|four|15|fifteen
        5|five|20|twenty
        6|six|30|thirty
        7|seven|40|forty
        8|eight|50|fifty
        9|nine|100|one hundred
      `, [1, 3]),
      text(
        'Числа от 21 до 99 между десятками пишутся через дефис: twenty-one, ninety-nine. В британском английском после сотни с остатком часто звучит and: one hundred and five. В порядковых числах запомните first, second, third, fifth, twelfth и twentieth. Дату 5 April можно сказать the fifth of April.',
        'Дни недели и названия месяцев пишутся с заглавной буквы. Дни недели: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Месяцы: January, February, March, April, May, June, July, August, September, October, November, December.',
      ),
      table('Предлоги времени и места', ['Предлог', 'Время', 'Место'], `
        at|at six, at noon, at night|at the station, at the bus stop
        on|on Monday, on 5 April|on the table, on the second floor
        in|in June, in 2026, in the morning|in a room, in London
        to|—|go to the station
        from|from six to eight|come from London
        by|by Friday, by six|by the window, travel by train
      `, [0, 1, 2]),
      text('Время можно назвать по цифрам: six thirty. В разговоре half past six означает 6:30, a quarter past six — 6:15, a quarter to seven — 6:45. С выражениями last Monday, next week, this evening и every day предлог времени обычно не нужен.'),
      check(['Скажите «в среду в семь вечера».', 'On Wednesday at seven in the evening.'], ['Назовите 6:45.', 'A quarter to seven, или six forty-five.']),
    ],
  },
  {
    id: 'tenses', title: 'Английские времена и их употребление', level: 'A1 → B1', sources: ['verbs', 'grammar', 'intermediate'],
    blocks: [
      text(
        'В таблицах учебников часто выделяют 12 моделей времени и вида. В английском настоящее и прошедшее могут выражаться формой самого глагола. Для будущего используются отдельные конструкции, в том числе will. Начните с Present Simple, Present Continuous, Past Simple, способов выражения будущего и Present Perfect.',
        'V — начальная форма, V2 — прошедшая, V3 — причастие прошедшего времени. Simple сообщает факт или описывает регулярность. Continuous показывает процесс в определённый момент. Perfect связывает действие с другим моментом. Perfect Continuous подчёркивает продолжительность до этого момента.',
      ),
      table('Учебная таблица 12 моделей', ['Модель', 'Формула', 'Пример', 'Смысл'], `
        Present Simple|V / V+s|She works on Tuesdays.|Привычка или факт.
        Present Continuous|am/is/are + V-ing|She is working now.|Действие идёт сейчас.
        Present Perfect|have/has + V3|She has finished the report.|К настоящему есть результат.
        Present Perfect Continuous|have/has been + V-ing|She has been working all morning.|Длительное действие, связанное с настоящим.
        Past Simple|V2|She worked yesterday.|Завершённое событие в прошлом.
        Past Continuous|was/were + V-ing|She was working at six.|В шесть действие было в процессе.
        Past Perfect|had + V3|She had finished before I arrived.|Одно прошлое событие произошло раньше другого.
        Past Perfect Continuous|had been + V-ing|She had been working for hours before the call.|Длительность до прошлого момента.
        Future Simple|will + V|She will call later.|Обещание, решение или прогноз.
        Future Continuous|will be + V-ing|She will be working at six tomorrow.|Будущий процесс в конкретный момент.
        Future Perfect|will have + V3|She will have finished by Friday.|К будущему сроку будет результат.
        Future Perfect Continuous|will have been + V-ing|By June, she will have been working here for a year.|Длительность к будущему сроку.
      `, [0, 1, 2]),
      heading('Сейчас, обычно и вчера'),
      text('Present Simple подходит к usually и every day: I usually walk. Present Continuous подходит к now и временным ситуациям: I’m taking the bus this week. Глаголы состояния know, want, need обычно идут в Simple. Завершившееся событие с yesterday, last week или in 2024 ставьте в Past Simple. Past Continuous помогает описать фон.'),
      examples(`I was waiting when she called.|Я ждал, когда она позвонила.
        I’ve lost my key. I can’t open the door.|Я потерял ключ. Сейчас не могу открыть дверь.
        I lost my key yesterday.|Я потерял ключ вчера.`),
      heading('Будущее, намерение и договорённость'),
      text('Will часто выражает решение в момент речи или обещание. Going to помогает сказать о намерении и прогнозе по наблюдаемым признакам. Present Continuous подходит для конкретной договорённости, а Present Simple — для расписания.'),
      examples(`There’s no milk. I’ll buy some.|Молока нет. Я куплю.
        I’m going to learn to drive.|Я собираюсь научиться водить.
        We’re meeting at noon.|Мы договорились встретиться в полдень.
        The museum opens at ten.|По расписанию музей открывается в десять.`),
      check(
        ['Что выбрать с yesterday: I saw her или I’ve seen her?', 'I saw her yesterday. Yesterday — завершённое прошлое.'],
        ['Как сказать «Я читал, когда он позвонил»?', 'I was reading when he called. Continuous показывает фон, Simple — отдельное событие.'],
        ['Выразите решение в момент речи: «Я возьму трубку».', 'I’ll get it. Will подходит для спонтанного решения.'],
      ),
    ],
  },
  {
    id: 'conjugation', title: 'Таблицы спряжения и неправильные глаголы', level: 'A1–A2', sources: ['verbs', 'grammar'],
    lesson: { id: 'past-simple', title: 'Past Simple и неправильные глаголы' },
    blocks: [
      text('Выберите глагол и сравните пять моделей. В Present Simple с he, she, it добавляйте -s, -es или -ies. В Past Simple большинство глаголов имеют одну форму для всех лиц. В Continuous меняются am, is, are, а в Perfect — have, has.'),
      { kind: 'conjugations' },
      table('Утверждение, отрицание и вопрос на примере she / work', ['Форма', 'Утверждение', 'Отрицание', 'Вопрос'], `
        Present Simple|She works.|She doesn’t work.|Does she work?
        Present Continuous|She is working.|She isn’t working.|Is she working?
        Past Simple|She worked.|She didn’t work.|Did she work?
        Present Perfect|She has worked.|She hasn’t worked.|Has she worked?
        Future with will|She will work.|She won’t work.|Will she work?
      `, [0, 1, 2, 3]),
      table('Частые неправильные глаголы', ['V', 'V2', 'V3', 'Перевод'], `
        be|was / were|been|быть
        have|had|had|иметь
        do|did|done|делать
        go|went|gone|идти
        come|came|come|приходить
        get|got|got|получать
        give|gave|given|давать
        take|took|taken|брать
        make|made|made|делать, создавать
        see|saw|seen|видеть
        eat|ate|eaten|есть
        drink|drank|drunk|пить
        speak|spoke|spoken|говорить
        say|said|said|сказать
        tell|told|told|сообщать
        think|thought|thought|думать
        know|knew|known|знать
        read|read /red/|read /red/|читать
        write|wrote|written|писать
        find|found|found|находить
        meet|met|met|встречать
        buy|bought|bought|покупать
        bring|brought|brought|приносить
        leave|left|left|уходить
        put|put|put|класть
      `, [0, 1, 2]),
      text('После did, didn’t, do и does основной глагол возвращается к начальной форме. Окончание -ed произносится /t/ после глухих звуков, как в worked, /d/ после звонких, как в played, и /ɪd/ после /t/ и /d/, как в wanted и needed.'),
      check(['Исправьте Did she went?', 'Did she go? После did нужна V.'], ['Какая форма подходит после has: wrote или written?', 'Written. После has нужна V3.']),
    ],
  },
  {
    id: 'adjectives', title: 'Прилагательные, наречия и сравнения', level: 'A1–A2', sources: ['grammar'],
    lesson: { id: 'comparison', title: 'Сравнения и выбор' },
    blocks: [
      text(
        'Прилагательное обычно стоит перед существительным или после be: a quiet room, the room is quiet. Формы числа у прилагательного не меняются. Наречие может показывать, как происходит действие: speak slowly. Наречия частоты обычно ставятся перед смысловым глаголом и после be: I usually walk. I’m often tired.',
        'Окончание -ed у некоторых прилагательных описывает чувство, а -ing — то, что его вызывает: I’m bored because the film is boring. Хорошо различать good и well: She’s a good singer. She sings well.',
      ),
      table('Сравнительная и превосходная степени', ['Правило', 'Сравнение', 'Превосходная форма'], `
        Часто -er/-est у коротких слов.|shorter than|the shortest
        После согласной + y меняем y на i.|easier than|the easiest
        У многих длинных слов more/most.|more comfortable than|the most comfortable
        Неправильные формы good и bad.|better, worse|the best, the worst
        Равенство и различие.|as fast as / not as fast as|—
      `, [1, 2]),
      check(['Скажите «Поезд быстрее автобуса».', 'The train is faster than the bus.'], ['Выберите bored или boring: I’m ___.', 'Bored, если вам скучно. Boring описывает, что вызывает скуку.']),
    ],
  },
  {
    id: 'perfect', title: 'Опыт, результат и длительность', level: 'A2 → B1', sources: ['verbs', 'intermediate'],
    lesson: { id: 'present-perfect', title: 'Present Perfect и опыт' },
    blocks: [
      text('Present Perfect подходит, если спрашиваем об опыте без завершённого периода или важен результат сейчас. Ever употребляется в вопросах об опыте, never — когда опыта не было. Already, just и yet помогают уточнить, что уже произошло, только что произошло или пока не произошло.'),
      table('Смысл выбирает форму', ['Ситуация', 'Пример', 'Перевод'], `
        Опыт без даты|Have you ever been to Bath?|Ты когда-нибудь был в Бате?
        Результат сейчас|I’ve just sent the email.|Я только что отправил письмо.
        Завершённый период|I sent it yesterday.|Я отправил его вчера.
        Состояние до настоящего|I’ve known Maya since June.|Я знаю Майю с июня.
        Действие до настоящего|We’ve been waiting for an hour.|Мы ждём уже час.
        Действие до момента в прошлом|The train had left before we arrived.|Поезд уже ушёл к нашему приезду.
      `, [1]),
      text('Since указывает точку отсчёта, for — продолжительность. Ago отсчитывает время назад от настоящего и часто идёт с Past Simple: I moved here two years ago. Been обычно означает, что человек посетил место и вернулся. Gone может означать, что человек уехал и ещё не вернулся: She’s gone to London.'),
      check(['Выберите I’ve lived here for two years или I live here since 2024 для ситуации, которая продолжается.', 'I’ve lived here for two years. С точкой отсчёта тоже нужен Perfect: I’ve lived here since 2024.'],
        ['Переведите «Я уже закончил».', 'I’ve already finished. Already обычно стоит между have и V3.']),
    ],
  },
  {
    id: 'modal', title: 'Умения, разрешения, правила и советы', level: 'A1–A2', sources: ['grammar', 'verbs'],
    lesson: { id: 'advice', title: 'Советы, правила и необходимость' },
    blocks: [
      text('После can, could, should, must, may, might и will ставится начальная форма без to. У них обычно нет -s в третьем лице. В вопросе модальный глагол ставится перед подлежащим: Can she come? В have to меняется have, а вопросы и отрицания обычно используют do/does/did.'),
      table('Что означают частые конструкции', ['Когда нужна', 'Образец', 'Перевод'], `
        Умение или возможность|I can swim.|Я умею плавать.
        Разрешение или просьба|Could I sit here?|Можно здесь сесть?
        Вежливая просьба|Could you open the window?|Вы могли бы открыть окно?
        Совет|You should get some rest.|Тебе стоит отдохнуть.
        Требование|I have to leave at six.|Мне нужно уйти в шесть.
        Запрет|You mustn’t park here.|Здесь нельзя парковаться.
        Отсутствие необходимости|You don’t have to call.|Тебе необязательно звонить.
        Возможность, в которой не уверены|It might rain later.|Позже может пойти дождь.
      `, [1]),
      check(['Как сказать «Вам необязательно приходить рано»?', 'You don’t have to come early. Mustn’t означало бы запрет.'], ['Исправьте She can to swim.', 'She can swim. После can используется начальная форма без to.']),
    ],
  },
  {
    id: 'conditionals', title: 'Условия, гипотезы и пожелания', level: 'A2 → B1', sources: ['intermediate'],
    lesson: { id: 'conditions', title: 'Условия и результаты' },
    blocks: [
      table('Основные условные конструкции', ['Модель', 'Форма', 'Пример', 'Когда подходит'], `
        Zero|if + Present Simple, Present Simple|If the door is open, the room gets cold.|Привычный результат или закономерность.
        First|if + Present Simple, will + V|If it rains, we’ll stay in.|Реальная возможность в будущем.
        Second|if + Past Simple, would + V|If I lived closer, I’d walk to work.|Воображаемая ситуация сейчас или в будущем.
        Third|if + Past Perfect, would have + V3|If we had left earlier, we would have caught the train.|Другой исход уже завершившегося прошлого.
      `, [0, 1, 2]),
      text('В главной части могут быть can, might или повелительная форма: Call me if you need help. После if в обычном условии о будущем ставьте настоящее. Unless означает «если не»: I’ll go unless it rains. В конструкции If I were you, I’d … дают совет.'),
      check(['Переведите «Если автобус опоздает, мы пойдём пешком».', 'If the bus is late, we’ll walk.'], ['Вообразите «Если бы у меня было больше времени, я бы читал больше».', 'If I had more time, I would read more.']),
    ],
  },
  {
    id: 'complex', title: 'Пассив, относительные придаточные и пересказ', level: 'A2 → B1', sources: ['verbs', 'intermediate'],
    lesson: { id: 'passive', title: 'Пассивный залог' },
    blocks: [
      heading('Когда действие важнее исполнителя'),
      text('В пассиве ставьте be в нужном времени и добавляйте V3. The shop sells tickets → Tickets are sold at the shop. В Past Simple: was/were sold, в будущем: will be sold. Если нужно назвать исполнителя, используйте by.'),
      heading('Как уточнить, о ком или о чём идёт речь'),
      text('Who относится к людям, which — к предметам, where — к месту, whose — к принадлежности. В уточняющем придаточном без запятых для людей и предметов возможен that. Когда относительное слово заменяет дополнение, его можно опустить: the book I bought. Добавочное замечание выделяется запятыми, например My bike, which is old, still works.'),
      heading('Как передать чужие слова'),
      text('Say может вводить высказывание без названного собеседника: Anna said she was tired. После tell обычно назовите, кому сказали: Anna told me she was tired. В косвенном вопросе восстановите порядок утверждения: “Where do you live?” → She asked where I lived. Для общего вопроса используйте if или whether.'),
      examples(`The door was repaired yesterday.|Дверь починили вчера.
        The person who called is here.|Человек, который звонил, здесь.
        She told me she would call later.|Она сказала мне, что позвонит позже.`),
      check(['Переделайте Someone sent the email yesterday в пассив.', 'The email was sent yesterday.'], ['Перескажите “Where is the station?” со словами He asked.', 'He asked where the station was. В косвенном вопросе порядок как в утверждении.']),
    ],
  },
  {
    id: 'verb-patterns', title: 'To, -ing, связки и фразовые глаголы', level: 'A2 → B1', sources: ['grammar', 'intermediate'],
    blocks: [
      text('После want, need, decide, hope обычно ставьте to + V: We decided to stay. После enjoy, avoid, finish обычно идёт -ing: I enjoy reading. У like возможны обе формы. Stop doing обычно значит перестать что-то делать, а stop to do — остановиться, чтобы сделать что-то другое.'),
      examples(`I went to the shop to buy bread.|Я пошёл в магазин, чтобы купить хлеб.
        She finished reading the book.|Она дочитала книгу.
        We stopped to buy tea.|Мы остановились, чтобы купить чай.
        He stopped drinking coffee.|Он перестал пить кофе.`),
      table('Связки для рассказа или письма', ['Связка', 'Роль', 'Пример'], `
        first / then / finally|Порядок событий.|First we waited. Then we called.
        because|Причина.|I stayed home because it was cold.
        so|Результат.|It was cold, so I stayed home.
        although|Уступка.|Although it was cold, we went out.
        however|Противопоставление между фразами.|It was cold. However, we went out.
      `, [0, 2]),
      text('У фразовых глаголов учите целое сочетание: look for («искать»), find out («выяснить»), get on («садиться в транспорт»), turn off («выключать»). Некоторые сочетания разделимы, например turn the light off или turn off the light. С местоимением в этом примере нужно turn it off.'),
      check(['Поставьте read после enjoy.', 'I enjoy reading.'], ['Замените the radio местоимением в Turn off the radio.', 'Turn it off. It ставится между turn и off.']),
    ],
  },
  {
    id: 'situations', title: 'Разговорник и самостоятельная практика', level: 'A1–A2', sources: ['cefr'],
    blocks: [
      table('Реплики для знакомства, поездки и быта', ['Ситуация', 'Английский', 'Перевод'], `
        Знакомство|Hi! I’m Alex. Nice to meet you.|Привет! Я Алекс. Приятно познакомиться.
        Повтор|Could you say that again, please?|Можете повторить, пожалуйста?
        Уточнение|What does this word mean?|Что значит это слово?
        Маршрут|Excuse me, how do I get to the station?|Извините, как пройти к вокзалу?
        Кафе|Could I have the bill, please?|Можно счёт, пожалуйста?
        Магазин|Do you have this in a smaller size?|У вас есть это меньшего размера?
        Отель|I have a reservation under the name Bell.|У меня бронь на фамилию Белл.
        Запись на приём|I’d like to make an appointment.|Мне бы хотелось записаться на приём.
        Помощь|Could you help me, please?|Можете мне помочь, пожалуйста?
        Сообщение|Thanks for your email. I’ll reply tomorrow.|Спасибо за письмо. Я отвечу завтра.
      `, [1]),
      text('Для одного занятия выберите ситуацию и прочитайте диалог из урока. Поменяйте в нём место, время или заказ. Затем напишите свою реплику и проговорите её вслух. После текста для чтения перескажите главную мысль своими словами и добавьте собственный пример.'),
      check(['Попросите говорить медленнее.', 'Could you speak more slowly, please?'], ['Спросите, есть ли обувь большего размера.', 'Do you have these shoes in a larger size?']),
    ],
  },
]

const pronouns = ['I', 'you', 'he / she / it', 'we', 'they'] as const
const be = ['am', 'are', 'is', 'are', 'are'] as const
const verbPatterns = [
  { infinitive: 'work', meaning: 'работать', third: 'works', past: 'worked', participle: 'worked', continuous: 'working' },
  { infinitive: 'study', meaning: 'учиться', third: 'studies', past: 'studied', participle: 'studied', continuous: 'studying' },
  { infinitive: 'go', meaning: 'идти, ехать', third: 'goes', past: 'went', participle: 'gone', continuous: 'going' },
  { infinitive: 'write', meaning: 'писать', third: 'writes', past: 'wrote', participle: 'written', continuous: 'writing' },
]

export const englishHandbook: HandbookData = {
  title: 'Справочник по английскому языку',
  chapters, sources,
  conjugations: {
    pronouns,
    columns: ['Present Simple', 'Present Continuous', 'Past Simple', 'Present Perfect', 'Future with will'],
    verbs: verbPatterns.map((verb) => ({
      infinitive: verb.infinitive, meaning: verb.meaning,
      forms: pronouns.map((_, index) => [
        index === 2 ? verb.third : verb.infinitive,
        `${be[index]} ${verb.continuous}`,
        verb.past,
        `${index === 2 ? 'has' : 'have'} ${verb.participle}`,
        `will ${verb.infinitive}`,
      ]),
    })),
  },
  readings: [
    {
      level: 'A1', title: 'A Saturday morning',
      paragraphs: [
        'My name is Alex. I live in a small flat near a park. On Saturdays I get up at eight. I have tea and toast for breakfast. My sister usually has coffee.',
        'After breakfast we walk to the market. We buy three apples and some bread. Then we meet our friend Sam in the park. Sam has a small brown dog. We sit under a tree and talk for a few minutes.',
      ],
      vocabulary: pairs(`flat|квартира
        on Saturdays|по субботам
        toast|тост, поджаренный хлеб
        market|рынок
        under|под`),
      translation: 'Меня зовут Алекс. Я живу в небольшой квартире рядом с парком. По субботам я встаю в восемь. На завтрак я пью чай и ем тосты. Моя сестра обычно пьёт кофе. После завтрака мы идём пешком на рынок. Мы покупаем три яблока и немного хлеба. Потом встречаемся с нашим другом Сэмом в парке. У Сэма маленькая коричневая собака. Мы садимся под деревом и разговариваем несколько минут.',
      questions: ['Во сколько Алекс встаёт по субботам?', 'Что они покупают на рынке?', 'Где они разговаривают?'],
      answers: ['В восемь — at eight.', 'Три яблока и немного хлеба.', 'Под деревом в парке.'],
      task: 'Опишите своё субботнее утро в четырёх предложениях. Используйте usually и after.',
    },
    {
      level: 'A2', title: 'The wrong platform',
      paragraphs: [
        'Last Saturday, Maya and I were going to visit a friend in York. We arrived at the station early, bought some sandwiches and waited on platform three. While we were talking, our train left from platform five. We had missed the announcement.',
        'A member of staff told us that another train would leave in forty minutes. We sent our friend a message and had lunch. I’ve checked the return tickets, so next time we’ll know exactly where to go.',
      ],
      vocabulary: pairs(`platform|платформа
        miss an announcement|пропустить объявление
        a member of staff|сотрудник
        in forty minutes|через сорок минут
        return ticket|билет туда и обратно`),
      translation: 'В прошлую субботу мы с Майей собирались навестить друга в Йорке. Мы приехали на вокзал рано, купили сэндвичи и ждали на третьей платформе. Пока мы разговаривали, наш поезд ушёл с пятой платформы. Мы пропустили объявление. Сотрудник сказал, что другой поезд отправится через сорок минут. Мы написали другу и пообедали. Я уже проверил билеты туда и обратно, поэтому в следующий раз мы будем точно знать, куда идти.',
      questions: ['На какой платформе они ждали?', 'Почему они опоздали?', 'Через сколько отправлялся следующий поезд?'],
      answers: ['На третьей платформе.', 'Они разговаривали и пропустили объявление. Поезд ушёл с пятой платформы.', 'Через сорок минут.'],
      task: 'Расскажите о сорвавшемся плане и объясните, что сделаете в следующий раз.',
    },
    {
      level: 'B1', title: 'The shared shelf',
      paragraphs: [
        'When I moved into my new flat, I noticed a small shelf beside the front door. It was full of books that people in the building had left there. A handwritten sign explained that anyone could take a book, as long as they left another one when they could.',
        'I found a novel that I had been looking for since winter. While I was reading it, I discovered a short note inside. Its previous reader had written down a line that made them laugh. I liked the idea, so I left a different line in a book of my own. Since then, I’ve met two neighbours through the books we’ve shared. If I ever move again, I’ll try to start another shelf.',
      ],
      vocabulary: pairs(`handwritten|написанный от руки
        as long as|при условии что
        previous|предыдущий
        write down|записать
        through|через, благодаря
        share|делиться`),
      translation: 'Когда я переехал в новую квартиру, я заметил небольшую полку возле входной двери. Она была полна книг, которые оставили жильцы дома. Написанная от руки табличка объясняла, что любой может взять книгу при условии, что оставит другую, когда сможет. Я нашёл роман, который искал с зимы. Пока я читал, я обнаружил внутри короткую записку. Предыдущий читатель записал строку, которая его рассмешила. Мне понравилась идея, и я оставил другую строку в одной из своих книг. С тех пор благодаря книгам, которыми мы делились, я познакомился с двумя соседями. Если я снова перееду, попробую устроить ещё одну такую полку.',
      questions: ['При каком условии можно взять книгу?', 'Какой оборот описывает книги, которые оставили жильцы?', 'Что рассказчик собирается сделать при следующем переезде?'],
      answers: ['Оставить другую книгу, когда будет возможность.', 'Books that people in the building had left there.', 'Попробовать устроить ещё одну общую книжную полку.'],
      task: 'Письменно перескажите историю и предложите похожую инициативу для своего дома. Используйте относительное придаточное и условие.',
    },
  ],
  books: [
    { level: 'A1', items: [
      { title: 'Little Women · Penguin Readers', url: 'https://www.penguinreaders.co.uk/ladybird-books/little-women/', note: 'Адаптация семейной истории с короткими предложениями и иллюстрациями.' },
      { title: 'A Christmas Carol · Penguin Readers', url: 'https://www.penguinreaders.co.uk/ladybird-books/a-christmas-carol/', note: 'Короткая адаптация Диккенса для чтения в Past Simple.' },
    ] },
    { level: 'A2', items: [
      { title: 'Wonder · Penguin Readers', url: 'https://www.penguinreaders.co.uk/ladybird-books/wonder/', note: 'Адаптированный роман о школьной жизни и дружбе.' },
      { title: 'Animal Farm · Penguin Readers', url: 'https://www.penguinreaders.co.uk/ladybird-books/animal-farm/', note: 'Адаптация повести Оруэлла. Можно потренировать пересказ цепочки событий.' },
    ] },
    { level: 'B1–B1+', items: [
      { title: 'Penguin Readers · Подборка B1', url: 'https://www.penguinreaders.co.uk/book-cefrs/b1/', note: 'Каталог издателя с адаптациями разных жанров для среднего уровня.' },
      { title: 'A Tale of Two Cities · Penguin Readers B1+', url: 'https://www.penguinreaders.co.uk/ladybird-books/a-tale-of-two-cities/', note: 'Адаптированный исторический роман с более длинными предложениями.' },
    ] },
    { level: 'B2', items: [
      { title: 'Penguin Readers · Подборка B2', url: 'https://www.penguinreaders.co.uk/book-cefrs/b2/', note: 'Публицистика и художественная проза с лексикой уровня B2.' },
      { title: 'The Godfather · Penguin Readers', url: 'https://www.penguinreaders.co.uk/ladybird-books/the-godfather/', note: 'Адаптация криминального романа для уровня B2.' },
    ] },
    { level: 'Оригинальная проза для продвинутых', items: [
      { title: 'The Adventures of Sherlock Holmes · Arthur Conan Doyle', url: 'https://www.gutenberg.org/ebooks/1661', note: 'Оригинальные детективные рассказы. Удобно читать по одному рассказу.' },
      { title: 'Pride and Prejudice · Jane Austen', url: 'https://www.gutenberg.org/ebooks/1342', note: 'Оригинальный роман с иронией, длинными фразами и исторической лексикой.' },
    ] },
  ],
  bibliography: [
    { ...sources.grammar, note: 'Тематические объяснения и интерактивные упражнения для A1–A2.' },
    { ...sources.intermediate, note: 'Правила, упражнения и примеры для перехода к B1–B2.' },
    { ...sources.essential, note: 'Пособие по британскому английскому с ответами для A1–B1.' },
    { ...sources.murphy, note: 'Грамматика для самостоятельной практики на B1–B2.' },
    { ...sources.sounds, note: 'Символы произношения и примеры британского и американского английского.' },
    { ...sources.cefr, note: 'Описания навыков, по которым ориентируются при выборе уровня.' },
  ],
}
