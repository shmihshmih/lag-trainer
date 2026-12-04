import { pairs, type Pair } from './types'

export const handbookSources = {
  alphabet: { title: 'TDK · Звуки, буквы и алфавит', url: 'https://yazim.tdk.gov.tr/content/01-ses-harf-ve-alfabe.html' },
  pronunciation: { title: 'Nihan Ketrez · Глава о звуках, открытый фрагмент Cambridge', url: 'https://assets.cambridge.org/97805217/63462/excerpt/9780521763462_excerpt.pdf#page=4' },
  harmony: { title: 'TDK · Гармония гласных и согласных', url: 'https://yazim.tdk.gov.tr/content/02-sesler-ve-ses-uyumlari.html' },
  particles: { title: 'TDK · Написание частиц и окончаний', url: 'https://yazim.tdk.gov.tr/content/03-bazi-kelime-ve-eklerin-yazilisi.html' },
  punctuation: { title: 'TDK · Пунктуация и апостроф', url: 'https://yazim.tdk.gov.tr/content/09-noktalama-isaretleri.html' },
  numbers: { title: 'TDK · Написание чисел', url: 'https://yazim.tdk.gov.tr/content/04-sayilarin-yazilisi.html' },
  ketrez: { title: 'F. Nihan Ketrez · A Student Grammar of Turkish', url: 'https://www.cambridge.org/core/books/student-grammar-of-turkish/D0A828262BA02D073DC39FC155874B2B' },
  aorist: { title: 'Nihan Ketrez · Глава о широком времени, Cambridge', url: 'https://www.cambridge.org/core/books/abs/student-grammar-of-turkish/present-tense-with-the-aorist-irar/DFF7FCDD5DB7DFEE54C7082DBE61D069' },
  compound: { title: 'Nihan Ketrez · Глава о сложных временах, Cambridge', url: 'https://www.cambridge.org/core/books/abs/student-grammar-of-turkish/compound-tenses/DCFB648F113C32FE20F9B4C9D33ABC17' },
  essential: { title: 'Aslı Göksel, Celia Kerslake · Turkish: An Essential Grammar', url: 'https://www.routledge.com/Turkish-An-Essential-Grammar/Gksel-Kerslake/p/book/9780415462693' },
  subordination: { title: 'Nihan Ketrez · Subordination, Cambridge', url: 'https://www.cambridge.org/core/books/abs/student-grammar-of-turkish/subordination/1DDAF982AE4CAAD381F3721DC689DC55' },
  yedi: { title: 'Yunus Emre Enstitüsü · Yedi İklim Türkçe', url: 'https://www.yee.org.tr/tr/yayinlar/yedi-iklim-turkce-seti' },
}

export type SourceId = keyof typeof handbookSources

export type HandbookTable = {
  caption: string
  columns: { label: string; language?: 'tr' }[]
  rows: readonly (readonly string[])[]
}

export type HandbookBlock =
  | { kind: 'text'; paragraphs: string[] }
  | { kind: 'heading'; title: string }
  | { kind: 'table'; table: HandbookTable }
  | { kind: 'examples'; examples: Pair[] }
  | { kind: 'check'; questions: string[]; answers: string[] }
  | { kind: 'conjugations' }

export type HandbookChapter = {
  id: string
  title: string
  level: string
  blocks: HandbookBlock[]
  sources?: SourceId[]
  lesson?: { id: string; title: string }
}

const text = (...paragraphs: string[]): HandbookBlock => ({ kind: 'text', paragraphs })
const heading = (title: string): HandbookBlock => ({ kind: 'heading', title })
const examples = (source: string): HandbookBlock => ({ kind: 'examples', examples: pairs(source) })
const table = (caption: string, headers: string[], rows: string, turkish: number[] = []): HandbookBlock => ({
  kind: 'table',
  table: {
    caption,
    columns: headers.map((label, index) => ({ label, language: turkish.includes(index) ? 'tr' : undefined })),
    rows: rows.trim().split('\n').map((row) => row.trim().split('|')),
  },
})
const check = (...items: [string, string][]): HandbookBlock => ({
  kind: 'check', questions: items.map(([question]) => question), answers: items.map(([, answer]) => answer),
})

export const handbookChapters: HandbookChapter[] = [
  {
    id: 'alphabet', title: 'Алфавит и произношение', level: 'A1', sources: ['alphabet', 'pronunciation'],
    lesson: { id: 'alphabet', title: 'Алфавит и звуки' },
    blocks: [
      text(
        'В турецком алфавите 29 букв, из них восемь гласных: a, e, ı, i, o, ö, u, ü. Буквы q, w и x встречаются в иностранных написаниях, например в некоторых именах и брендах.',
        'Сразу выучите две пары: I → ı и İ → i. Например, ışık («свет») начинается с ı, а isim («имя») с i. Русские подсказки в таблице приближённые. Точный звук отмечен в квадратных скобках, где это помогает различить буквы.',
      ),
      table('Все 29 букв в алфавитном порядке', ['Буква', 'Как читать', 'Пример', 'Перевод'], `
        A a|«а» [a]|araba|машина
        B b|«б» [b]|balık|рыба
        C c|слитное «дж» [dʒ]|cam|стекло
        Ç ç|«ч» [tʃ]|çay|чай
        D d|«д» [d]|deniz|море
        E e|приблизительно «э» [e~ɛ]|ev|дом
        F f|«ф» [f]|fırın|печь, пекарня
        G g|«г» [ɡ], перед передними гласными мягче|göl|озеро
        Ğ ğ|удлиняет гласную или меняет переход между гласными|dağ|гора
        H h|лёгкое придыхание [h]|hava|погода
        I ı|близко к «ы» [ɯ], губы не округляются|ışık|свет
        İ i|«и» [i]|isim|имя
        J j|«ж» [ʒ]|jet|реактивный самолёт
        K k|«к» [k], перед передними гласными мягче|kedi|кошка
        L l|«л» [l~ɫ]|limon|лимон
        M m|«м» [m]|masa|стол
        N n|«н» [n]|nehir|река
        O o|«о» [o]|okul|школа
        Ö ö|звук [ø]: язык как для «э», губы округлены|ördek|утка
        P p|«п» [p]|park|парк
        R r|короткое «р» [ɾ]|renk|цвет
        S s|«с» [s]|su|вода
        Ş ş|«ш» [ʃ]|şeker|сахар
        T t|«т» [t]|tren|поезд
        U u|«у» [u]|un|мука
        Ü ü|звук [y]: язык как для «и», губы округлены|üzüm|виноград
        V v|«в» [v]|vapur|паром
        Y y|«й» [j]|yol|дорога
        Z z|«з» [z]|zeytin|оливка
      `, [0, 2]),
      text(
        'Ğ называют yumuşak ge. В dağ предшествующее a удлиняется, отдельного звука [ɡ] в конце нет. Между гласными произношение зависит от их сочетания. Сравните dağ («гора») с обычной g в göl («озеро»).',
        'Ударение часто падает на последний слог. Топонимы, заимствования и некоторые суффиксы дают исключения. Особые написания с â, î, û встречаются в отдельных словах. Например, hâlâ — «всё ещё», hala — «тётя со стороны отца».',
      ),
      check(
        ['Напишите строчные пары для I и İ.', 'I → ı, İ → i.'],
        ['В каком слове читается «дж»: cam или çay?', 'В cam. C передаёт «дж», ç в çay передаёт «ч».'],
        ['Какой звук обозначает ü в üzüm?', 'Округлённый передний [y]. Скажите «и» и округлите губы.'],
      ),
    ],
  },
  {
    id: 'first-sentences', title: 'Как устроено предложение', level: 'A1', sources: ['ketrez', 'essential'],
    lesson: { id: 'pronouns', title: 'Местоимения и «быть»' },
    blocks: [
      text(
        'В турецком значительная часть грамматики выражается суффиксами. Например, ev-ler-im-de буквально разбирается как «дом + множественное число + мой + где» и означает «в моих домах». Дефисы здесь помогают разбору, обычное написание слитное: evlerimde.',
        'Нейтральный порядок — подлежащее, дополнение, сказуемое. Сказуемое обычно стоит в конце, а прилагательное — перед существительным. Перед сказуемым часто находится смысловой фокус. Если лицо ясно по окончанию, подлежащее можно опустить.',
        'Грамматического рода нет. O может означать «он», «она» или «оно». Отдельных обязательных артиклей тоже нет. Bir означает «один» и часто выделяет неопределённый предмет: bir kitap — «одна / какая-то книга».',
      ),
      examples(`Ben her gün kitap okuyorum.|Я читаю книги каждый день.
        Bugün çay içiyorum.|Сегодня я пью чай.
        Bu küçük bir ev.|Это маленький дом.`),
      table('Личные местоимения и именное сказуемое', ['Лицо', 'Перевод', 'Пример'], `
        ben|я|öğretmenim
        sen|ты|öğretmensin
        o|он, она, оно|öğretmen
        biz|мы|öğretmeniz
        siz|вы, вежливое Вы|öğretmensiniz
        onlar|они|öğretmenler
      `, [0, 2]),
      text(
        'В обычном настоящем отдельное «быть» часто выражается личным окончанием. Öğretmenim значит «я учитель». После гласной у первого лица появляется связующее y: öğrenciyim. В третьем лице единственного числа окончание обычно не слышно: O öğrenci. Форма -DIr встречается в определениях, формальных утверждениях и других специальных контекстах.',
        'Отрицательное именное сказуемое строится с değil: öğrenci değilim — «я не студент». Наличие и отсутствие выражаются var и yok. С принадлежностью они дают «у меня есть» или «у меня нет». В прошлом используются формы vardı и yoktu.',
        'Bu — «это, этот» рядом с говорящим, şu указывает на предмет, на который направляют внимание, o — «тот» или уже известный предмет. Множественные формы bunlar, şunlar, onlar. При существительном указатель обычно не меняется: bu kitaplar — «эти книги».',
      ),
      examples(`Ben öğrenciyim.|Я студент или студентка.
        Öğretmen değilim.|Я не учитель.
        Evde su var.|Дома есть вода.
        Arabam yok.|У меня нет машины.
        Bu kitap sizin mi?|Эта книга ваша?`),
      check(
        ['Скажите «Я дома».', 'Evdeyim. Местный падеж evde и окончание первого лица -yim.'],
        ['Скажите «У меня есть брат или сестра».', 'Kardeşim var. Притяжательное -im означает «мой», var передаёт наличие.'],
      ),
    ],
  },
  {
    id: 'harmony', title: 'Гармония гласных и правописание', level: 'A1–A2', sources: ['harmony', 'particles', 'punctuation'],
    lesson: { id: 'harmony', title: 'Гармония гласных' },
    blocks: [
      text(
        'Для гармонирующего суффикса смотрите на последнюю гласную формы, к которой он добавляется. В формулах A обозначает a или e, I — ı, i, u или ü, D — d или t. Это условные обозначения для таблиц. В самом слове пишут выбранную букву.',
      ),
      table('Выбор варианта суффикса по последней гласной', ['Последняя гласная', 'A', 'I', 'Пример'], `
        a, ı|a|ı|kitaplar, kitabı
        e, i|e|i|evler, evi
        o, u|a|u|okullar, okulu
        ö, ü|e|ü|günler, günü
      `, [0, 1, 2, 3]),
      text(
        'После глухих p, ç, t, k, f, h, s, ş суффиксы с D берут t. Сравните evde и parkta, evden и işten, geldi и yaptı. В некоторых основах перед суффиксом на гласную меняется последняя согласная: kitap → kitabı, ağaç → ağacı, kanat → kanadı, çocuk → çocuğu. Есть исключения, например top → topu и saat → saati.',
        'Между двумя гласными часто появляется y: araba → arabaya, arabayı. В третьем лице притяжательного окончания после гласной появляется s: araba → arabası. Перед падежным окончанием после такого притяжательного нужен n: arabasında, arabasına. В отдельных словах выпадает гласная основы: burun → burnu, şehir → şehri.',
        'Гармония относится к изменяемой части суффикса. В -(I)yor звук o в yor сохраняется. У заимствований встречаются исключения вроде saatler. Удобно запоминать такие слова сразу с одним примером окончания.',
      ),
      table('Частицы и апостроф', ['Что проверить', 'Написание', 'Перевод'], `
        Вопросительное mı, mi, mu, mü пишется отдельно|Evde misin?|Ты дома?
        Союз da / de «тоже» пишется отдельно|Ben de geliyorum.|Я тоже иду.
        Местный падеж -DA пишется слитно|Evde kalıyorum.|Я остаюсь дома.
        Союз ki обычно пишется отдельно|Biliyorum ki zor.|Я знаю, что это трудно.
        Суффикс -ki пишется слитно|Evdeki kitap|Книга, которая дома
        Падеж после имени собственного отделяем апострофом|Ankara’ya, Ayşe’nin|в Анкару, Айше (чей?)
        Словообразование и множественное число обычно без апострофа|Ankaralı, Türkçe, Türkler|житель Анкары, турецкий язык, турки
      `, [1]),
      text('Из правила об апострофе есть исключения. Например, к полным названиям учреждений падежное окончание обычно присоединяется без апострофа: Türk Dil Kurumuna.'),
      check(
        ['Выберите evler или evlar.', 'Evler. После e суффикс с A принимает e.'],
        ['Напишите «в парке» и «из парка».', 'Parkta, parktan. Конечный k требует t.'],
        ['Как написать «Ты тоже идёшь?»', 'Sen de geliyor musun? Союз de и вопросительное musun пишутся отдельно.'],
      ),
    ],
  },
  {
    id: 'cases', title: 'Существительное и шесть падежей', level: 'A1–A2', sources: ['ketrez', 'essential'],
    lesson: { id: 'directions', title: 'Маршрут и «куда?»' },
    blocks: [
      text(
        'Обычный порядок суффиксов у существительного — число, принадлежность, падеж: kitap-lar-ım-dan → kitaplarımdan («из моих книг»). После количества существительное обычно остаётся в единственном числе: iki kitap («две книги»), beş öğrenci («пять студентов»).',
      ),
      table('Падежи на примере ev и araba', ['Падеж', 'Суффикс', 'Формы', 'Когда нужен'], `
        Основной / именительный|без суффикса|ev, araba|Подлежащее и, в подходящем контексте, неопределённый прямой объект.
        Винительный|-(y)I|evi, arabayı|Конкретный прямой объект: эту книгу, эту машину.
        Дательный|-(y)A|eve, arabaya|Куда, к кому, кому.
        Местный|‑DA|evde, arabada|Где, иногда когда.
        Исходный|‑DAn|evden, arabadan|Откуда, от кого, из чего.
        Родительный|-(n)In|evin, arabanın|Чей? Первое слово в конструкции принадлежности.
      `, [1, 2]),
      text(
        'Винительный полезно учить на паре kahve içtim («я пил кофе») и kahveyi içtim («я выпил этот кофе»). Даже с bir винительный возможен, когда предмет конкретен: Bir kitabı arıyorum («я ищу одну конкретную книгу»).',
        'Падеж может зависеть от глагола. Bakmak «смотреть на» требует дательного: bana bak. Hoşlanmak «нравиться, испытывать симпатию» употребляется с исходным: müzikten hoşlanıyorum. У ben и sen дательные формы особые: bana, sana. У bu, şu и o появляются формы buna, şuna, ona.',
        'Орудие, транспорт и совместность часто выражаются ile или окончанием -(y)lA: trenle, arkadaşımla, arabayla. Его удобно выучить рядом с падежами, хотя его выделение в отдельный падеж зависит от грамматического описания.',
      ),
      examples(`Kitabı masaya koydum.|Я положил книгу на стол.
        Kitap masada.|Книга на столе.
        Kitabı masadan aldım.|Я взял книгу со стола.
        Ayşe’ye bir mesaj yazdım.|Я написал Айше сообщение.`),
      check(
        ['Как различить «на кухне», «на кухню» и «из кухни»?', 'Mutfakta, mutfağa, mutfaktan. В mutfağa конечный k смягчается перед гласной.'],
        ['Как сказать «Я сейчас читаю эту книгу»?', 'Şimdi bu kitabı okuyorum. Указание bu делает объект конкретным.'],
        ['Как сказать «я еду на поезде»?', 'Trenle gidiyorum. Суффикс -le показывает способ передвижения.'],
      ),
    ],
  },
  {
    id: 'possession', title: 'Принадлежность, сравнение и послелоги', level: 'A1–A2', sources: ['ketrez', 'essential'],
    lesson: { id: 'family', title: 'Семья и принадлежность' },
    blocks: [
      text(
        'В конструкции принадлежности у владельца родительный падеж, у предмета — притяжательное окончание: Ayşe’nin kitabı («книга Айше»). Личные местоимения дают benim, senin, onun, bizim, sizin, onların. Если понятно, кому принадлежит объект, владельца можно опустить: kitabım («моя книга»).',
      ),
      table('Притяжательные окончания после согласной и гласной', ['Владелец', 'От ev', 'От araba'], `
        benim|evim|arabam
        senin|evin|araban
        onun|evi|arabası
        bizim|evimiz|arabamız
        sizin|eviniz|arabanız
        onların|evleri|arabaları
      `, [0, 1, 2]),
      text(
        'В названии типа предмета первое слово часто без родительного окончания: okul çantası («школьная сумка»). Сравните okulun çantası («сумка, принадлежащая школе»). С третьим лицом перед падежом добавляется n: çantasında («в его или её сумке»). Форма evleri по контексту может означать «их дом» или «его, её, их дома».',
        'Прилагательное перед существительным обычно не меняется: güzel ev, güzel evler. Daha образует сравнение, en — превосходную степень. Если сравниваются два предмета, второй часто стоит в исходном падеже: Bu çanta ötekinden daha hafif («эта сумка легче другой»).',
      ),
      table('Частые послелоги и выражения места', ['Конструкция', 'Что требует', 'Пример', 'Перевод'], `
        için|имя в основной форме, местоимения типа benim|senin için|для тебя
        gibi|имя в основной форме, местоимения типа benim|çocuk gibi|как ребёнок
        kadar|имя в основной форме, местоимения типа benim|benim kadar|столько же, сколько я
        göre|дательный|bana göre|по-моему
        önce / sonra|исходный|dersten sonra|после урока
        beri|исходный|dünden beri|со вчерашнего дня
        üstünde / yanında|родительный у предмета-ориентира|masanın üstünde|на столе, над столом
      `, [0, 2]),
      examples(`Benim odam seninkinden daha büyük.|Моя комната больше твоей.
        En yakın eczane nerede?|Где ближайшая аптека?
        Telefon çantanın içinde.|Телефон в сумке.`),
      check(
        ['Скажите «её машина» и «в её машине».', 'Onun arabası, onun arabasında. Перед местным падежом появляется n.'],
        ['Скажите «после работы» и «на столе» через выражение места.', 'İşten sonra, masanın üstünde.'],
      ),
    ],
  },
  {
    id: 'numbers-time', title: 'Числа, часы и даты', level: 'A1', sources: ['numbers', 'ketrez'],
    lesson: { id: 'numbers', title: 'Числа, цены и телефон' },
    blocks: [
      table('Единицы, десятки и сотня', ['Число', 'Турецкий', 'Число', 'Турецкий'], `
        0|sıfır|10|on
        1|bir|20|yirmi
        2|iki|30|otuz
        3|üç|40|kırk
        4|dört|50|elli
        5|beş|60|altmış
        6|altı|70|yetmiş
        7|yedi|80|seksen
        8|sekiz|90|doksan
        9|dokuz|100|yüz
      `, [1, 3]),
      text(
        'Тысяча — bin. Разряды идут от большего к меньшему: 28 — yirmi sekiz, 305 — üç yüz beş, 1 250 — bin iki yüz elli. Перед ровно сотней и тысячей bir обычно опускается. Словами части числа пишутся раздельно. Порядковые образуются с -(I)ncI: birinci, ikinci, üçüncü, dördüncü. В записи цифрами 5. и 5’inci обозначают «пятый».',
        'На вопрос Saat kaç? («Который час?») можно ответить Saat iki («Два часа») или Saat iki buçuk («Половина третьего»). На вопрос Saat kaçta? («Во сколько?») добавьте местное окончание: saat ikide («в два»), saat iki buçukta («в половине третьего»).',
        'Минуты после часа выражают через geçiyor: ikiyi çeyrek geçiyor («четверть третьего», 2:15). До следующего часа используют дательный и var: üçe çeyrek var («без четверти три», 2:45). С цифрами время часто оформляют через точку: 14.30’da.',
      ),
      table('Дни недели и месяцы', ['Порядок', 'Дни недели', 'Месяцы'], `
        1|pazartesi — понедельник|ocak — январь
        2|salı — вторник|şubat — февраль
        3|çarşamba — среда|mart — март
        4|perşembe — четверг|nisan — апрель
        5|cuma — пятница|mayıs — май
        6|cumartesi — суббота|haziran — июнь
        7|pazar — воскресенье|temmuz — июль
        8||ağustos — август
        9||eylül — сентябрь
        10||ekim — октябрь
        11||kasım — ноябрь
        12||aralık — декабрь
      `),
      text('В общем значении дни и месяцы обычно пишутся со строчной буквы. В полной дате — с прописной: 12 Mayıs 2026. Слова dün, bugün и yarın означают «вчера», «сегодня» и «завтра».'),
      check(
        ['Назовите 72 и 105.', 'Yetmiş iki, yüz beş.'],
        ['Скажите «Встречаемся в три часа».', 'Saat üçte buluşuyoruz. После глухого ç местное окончание начинается на t.'],
      ),
    ],
  },
  {
    id: 'verb-basics', title: 'Основа глагола, лицо, отрицание и вопрос', level: 'A1–A2', sources: ['ketrez', 'particles'],
    lesson: { id: 'questions', title: 'Как задавать вопросы' },
    blocks: [
      text(
        'Словарная форма глагола обычно кончается на -mak или -mek. Уберите это окончание, чтобы найти основу: yapmak → yap-, gelmek → gel-, okumak → oku-. Затем добавьте нужные элементы: основа + залог или возможность, если они нужны + отрицание, если оно нужно + время или наклонение + лицо.',
        'Geldim можно разобрать как gel-di-m («прийти + прошедшее + я»), gelmedim как gel-me-di-m («я не пришёл»), gelemedim как gel-e-me-di-m («я не смог прийти»). В примерах формы записаны слитно. В окончаниях лица есть несколько наборов. Сравните geliyorum, geldim, geliyoruz, geldik.',
        'Общий вопрос образуется отдельной частицей mı / mi / mu / mü. Её форма зависит от последней гласной слова перед частицей. Положение частицы отмечает фокус: Ali mi geldi? («пришёл именно Али?») и Ali geldi mi? («Али пришёл?»). С вопросительным словом частица обычно не нужна: Ali ne zaman geldi?',
      ),
      table('Лицо в общем вопросе', ['Модель', 'Форма', 'Перевод'], `
        -(I)yor|Geliyor musun?|Ты идёшь?
        -(A/I)r|Gelir misin?|Ты придёшь? / Ты ходишь?
        -DI|Geldin mi?|Ты пришёл?
        -mIş|Gelmiş misin?|Выходит, ты пришёл?
        -(y)AcAk|Gelecek misin?|Ты придёшь?
        Прошедшее с отрицанием|Gelmediniz mi?|Вы не пришли?
      `, [0, 1]),
      text(
        'В формах типа geliyorsun и geleceksin окончание второго лица в общем вопросе оказывается на частице: geliyor musun, gelecek misin. В прошедшем -DI личное окончание остаётся на глаголе: geldin mi, geldiniz mi. В третьем лице множественного числа обычно говорят geliyorlar mı? При явном подлежащем во множественном числе форма третьего лица единственного числа тоже возможна, особенно с неодушевлёнными существительными.',
        'Полезные вопросительные слова: kim («кто»), ne («что»), hangi («какой из»), nasıl («как»), neden или niçin («почему»), nerede («где»), nereye («куда»), nereden («откуда»), ne zaman («когда»), kaç («сколько» перед счётным предметом).',
      ),
      check(
        ['Найдите основу у okumak и у beklemek.', 'Oku- и bekle-.'],
        ['Как спросить «Ты сейчас работаешь?»', 'Şimdi çalışıyor musun? Личное -sun в musun.'],
        ['Как спросить «Ты вчера работал?»', 'Dün çalıştın mı? Личное -n остаётся в çalıştın.'],
      ),
    ],
  },
  {
    id: 'tenses', title: 'Основные времена и формы глагола', level: 'A1–A2', sources: ['ketrez', 'aorist', 'harmony'],
    blocks: [
      text('Удобно начать с пяти форм. Они показывают время, характер действия или то, как говорящий узнал о нём. В живой речи форма сочетается с наречиями времени и контекстом.'),
      table('Пять основных форм на примере gelmek', ['Форма', 'Когда употреблять', 'Утверждение', 'Отрицание', 'Вопрос'], `
        -(I)yor|Действие сейчас, временная ситуация или согласованный план.|Geliyorsun.|Gelmiyorsun.|Geliyor musun?
        -(A/I)r|Привычки, общие факты, предложения и обещания.|Gelirsin.|Gelmezsin.|Gelir misin?
        -DI|Обычный рассказ о завершённом событии.|Geldin.|Gelmedin.|Geldin mi?
        -mIş|Рассказ с опорой на чужие слова, вывод или неожиданное открытие.|Gelmişsin.|Gelmemişsin.|Gelmiş misin?
        -(y)AcAk|Планы, намерения, прогнозы.|Geleceksin.|Gelmeyeceksin.|Gelecek misin?
      `, [0, 2, 3, 4]),
      heading('Настоящее на -(I)yor · şimdiki zaman'),
      text('К основе на согласную добавляется -(ı/i/u/ü)yor. К основе на ı, i, u или ü присоединяется -yor: oku- → okuyor. Конечные a и e перед -yor сужаются: başla- → başlıyor, bekle- → bekliyor, söyle- → söylüyor. Запомните diyor, yiyor, gidiyor, ediyor. В отрицании -ma/-me тоже сужается: gelmiyorum, okumuyorum.'),
      examples(`Şimdi kitap okuyorum.|Я сейчас читаю книгу.
        Bu hafta evde çalışıyorum.|На этой неделе я работаю дома.
        Yarın İzmir’e gidiyoruz.|Завтра мы едем в Измир, это уже запланировано.`),
      heading('Широкое время · geniş zaman'),
      text('После гласной часто достаточно -r: oku-r, başla-r. После многих односложных основ будет -ar/-er: yap-ar, yaz-ar, git- → gider. После многосложных основ на согласную обычно -ır/-ir/-ur/-ür: çalış-ır. Частые односложные alır, bilir, gelir, görür, olur, verir запоминайте целиком. В отрицании: gelmem, gelmezsin, gelmez, gelmeyiz, gelmezsiniz, gelmezler.'),
      examples(`Her sabah kahve içerim.|Я пью кофе каждое утро.
        Bu otobüs meydana gider.|Этот автобус ходит до площади.
        Yarın seni ararım.|Я завтра тебе позвоню, обещаю.`),
      heading('Обычное прошедшее · -DI’li geçmiş zaman'),
      text('Выберите гласную по I и d/t по предыдущей согласной. Затем добавьте личное окончание: geldim, geldin, geldi, geldik, geldiniz, geldiler. У глухого окончания будет t: yaptım, içtim, gittim. В отрицании сначала -ma/-me: yapmadım, gelmedim.'),
      examples(`Dün işe gittim.|Вчера я пошёл на работу.
        Sabah kahvaltı yapmadık.|Утром мы не завтракали.
        Dün filmi izlediniz mi?|Вчера вы посмотрели фильм?`),
      heading('Прошедшее и вывод · -mIş’li geçmiş zaman'),
      text('Изменяемая гласная будет ı, i, u или ü: kalmış, gelmiş, unutmuş, görmüş. Контекст показывает, передаём ли мы чужие слова, делаем вывод по следам или сообщаем о неожиданной находке. С отрицанием: kalmamış, gelmemiş.'),
      examples(`Ece taşınmış.|Говорят, Эдже переехала.
        Yağmur yağmış, yerler ıslak.|Похоже, был дождь, земля мокрая.
        Anahtar çantamdaymış!|Оказывается, ключ был у меня в сумке!`),
      heading('Будущее · gelecek zaman'),
      text('После основы ставьте -(y)acak или -(y)ecek. После гласной появляется y: oku-y-acak, başla-y-acak. Перед личным окончанием на гласную конечное k меняется на ğ: geleceğim, geleceğiz. В отрицании: gel-me-y-ecek → gelmeyecek, gelmeyeceğim.'),
      examples(`Yarın seni arayacağım.|Завтра я тебе позвоню.
        Gelecek hafta burada olmayacağız.|На следующей неделе нас здесь не будет.
        Bu akşam ne yapacaksınız?|Что вы будете делать сегодня вечером?`),
      text('В официальных и письменных текстах встречается -mAktA со значением текущего действия или состояния: Firma yeni bir proje üzerinde çalışmaktadır («Компания работает над новым проектом»). Для разговорной речи начните с -(I)yor.'),
      check(
        ['Выберите форму для привычки «Мы по утрам пьём чай».', 'Sabahları çay içeriz. Şimdi çay içiyoruz — мы пьём чай сейчас.'],
        ['Переведите «Оказывается, он уже ушёл».', 'Çoktan gitmiş. -mIş показывает, что об уходе только узнали или сделали вывод.'],
        ['Напишите «Завтра мы придём».', 'Yarın geleceğiz. Перед -iz буква k меняется на ğ.'],
      ),
    ],
  },
  {
    id: 'conjugation', title: 'Таблицы спряжения', level: 'A1–A2', sources: ['ketrez', 'essential'],
    blocks: [
      text('Выберите глагол и сравните пять форм во всех шести лицах. В gitmek хорошо видно чередование t / d: gittim, gitmişim, но gidiyorum, giderim, gideceğim. В okuyorum, okurum и okuyacağım видны разные правила для основы на гласную.'),
      { kind: 'conjugations' },
      table('Как меняются отрицание и вопрос у gelmek', ['Время', 'Я не…', 'Ты не…', 'Вы не…', 'Вы …?'], `
        -(I)yor|gelmiyorum|gelmiyorsun|gelmiyorsunuz|geliyor musunuz?
        -(A/I)r|gelmem|gelmezsin|gelmezsiniz|gelir misiniz?
        -DI|gelmedim|gelmedin|gelmediniz|geldiniz mi?
        -mIş|gelmemişim|gelmemişsin|gelmemişsiniz|gelmiş misiniz?
        -(y)AcAk|gelmeyeceğim|gelmeyeceksin|gelmeyeceksiniz|gelecek misiniz?
      `, [0, 1, 2, 3, 4]),
      check(
        ['Поставьте yapmak в прошедшее для biz.', 'Yaptık. После p требуется -t-, для biz окончание -k.'],
        ['Поставьте okumak в будущее для ben.', 'Okuyacağım. После oku- появляется y, k перед -ım переходит в ğ.'],
        ['Поставьте gitmek в настоящее на -(I)yor для siz.', 'Gidiyorsunuz. В этой форме основа становится gid-.'],
      ),
    ],
  },
  {
    id: 'moods', title: 'Просьбы, возможность и условие', level: 'A2', sources: ['ketrez', 'essential'],
    lesson: { id: 'ability', title: 'Умение и вежливая просьба' },
    blocks: [
      table('Формы, которые выражают отношение к действию', ['Значение', 'Модель', 'Пример', 'Перевод'], `
        Приказ или просьба на «ты»|основа, в отрицании -mA|Bekle. Bekleme.|Подожди. Не жди.
        Вежливая просьба или обращение к нескольким|-(y)In, более официально -(y)InIz|Bekleyin. Beklemeyin.|Подождите. Не ждите.
        Побуждение в третьем лице|-sIn|Gelsin.|Пусть придёт.
        Предложение или решение говорящего|-(y)AyIm, -(y)AlIm|Gideyim mi? Gidelim.|Мне пойти? Давайте пойдём.
        Возможность, умение, разрешение|-(y)Abil-|Yüzebiliyorum.|Я умею плавать.
        Невозможность|-AmA- с y после гласной|Bugün gelemem.|Сегодня я не могу прийти.
        Совет или необходимость|-mAlI|Dinlenmelisin.|Тебе следует отдохнуть.
        Необходимость без указания лица|инфинитив + gerek / lazım|Bilet almak gerek.|Нужно купить билет.
        Возможное условие|широкое время + -sA|Yağmur yağarsa evde kalırız.|Если пойдёт дождь, останемся дома.
        Желание или гипотетическое условие|основа + -sA|Keşke gelse.|Вот бы он пришёл.
      `, [1, 2]),
      text(
        'В -(y)Abil- меняется только первая гласная: yapabilirim («могу сделать»), görebilirim («могу увидеть»), okuyabilirim («могу прочитать»). Сравните gelmem («я не приду») и gelemem («я не смогу прийти»). В вежливой просьбе используйте …ebilir misiniz?: Biraz bekleyebilir misiniz? («Вы можете немного подождать?»).',
        'При запрете или совете не делать ставьте отрицание перед наклонением: gitmeyin («не уходите»), geç kalmamalısın («тебе не следует опаздывать»). Условные формы возможны и при именном сказуемом: Hava güzelse yürüyelim («если погода хорошая, давайте прогуляемся»). Eğer можно добавить для ясности, но оно часто опускается.',
      ),
      examples(`Bir çay alabilir miyim?|Можно мне чай?
        Lütfen bir daha söyleyin.|Пожалуйста, скажите ещё раз.
        Vaktin varsa konuşalım.|Если у тебя есть время, давай поговорим.`),
      check(
        ['Вежливо попросите повторить.', 'Tekrar edebilir misiniz? Вопрос с -ebil и misiniz.'],
        ['Скажите «Мне нужно больше пить воды».', 'Daha çok su içmeliyim. -meli передаёт необходимость, -yim указывает на первое лицо.'],
        ['Как сказать «Если устанешь, отдыхай»?', 'Yorulursan dinlen. Условие на -ursan и повелительное dinlen.'],
      ),
    ],
  },
  {
    id: 'combined-tenses', title: 'Сложные времена и формы на -dı, -mış, -sa', level: 'A2 → B1', sources: ['compound', 'essential'],
    blocks: [
      text('Поверх основной формы можно добавить второй показатель. Он помещает действие в прошлое, передаёт чужие слова или задаёт условие. Затем обычно идёт личное окончание. Сравните gel-iyor-du-m, gel-ecek-ti-m, gel-miş-ti-m. После именных и глагольных форм на гласную может появляться y: evde-y-di-m («я был дома»).'),
      table('Сочетания, которые часто встречаются в рассказах', ['Форма', 'Что значит', 'Пример', 'Перевод'], `
        -yordu|действие шло в тот момент|Aradığında çalışıyordum.|Когда ты позвонил, я работал.
        -ardı / -irdi|привычка в прошлом|Eskiden her gün yürürdüm.|Раньше я гулял каждый день.
        -acaktı / -ecekti|план или будущее из точки в прошлом|Gelecektim, ama hastalandım.|Я собирался прийти, но заболел.
        -mıştı / -mişti|действие завершилось до другого момента в прошлом|Geldiğimde otobüs çoktan gitmişti.|Когда я пришёл, автобус уже ушёл.
        -yormuş|чужая информация о текущем действии|Ece evde çalışıyormuş.|Говорят, Эдже работает дома.
        -acakmış / -ecekmiş|чужая информация о будущем|Yarın gelecekmiş.|Говорят, он завтра придёт.
        -saydı / -seydi|нереальное условие в прошлом|Vaktim olsaydı gelirdim.|Если бы у меня было время, я бы пришёл.
      `, [0, 2]),
      check(
        ['Какая форма подходит для «Я читал, когда ты позвонил»?', 'Aradığında kitap okuyordum. Действие уже было в процессе.'],
        ['Как сказать «Говорят, встреча будет завтра»?', 'Toplantı yarın olacakmış. -AcAk показывает будущее, -mIş указывает на чужую информацию.'],
      ),
    ],
  },
  {
    id: 'complex-sentences', title: 'Залог, причастия и связная речь', level: 'A2 → B1', sources: ['ketrez', 'essential', 'subordination'],
    blocks: [
      heading('Залог и участники действия'),
      table('Как меняется основа глагола', ['Форма', 'Пример основы', 'Пример в предложении', 'Перевод'], `
        Действительный|yazmak|Ece mektubu yazdı.|Эдже написала письмо.
        Страдательный|yaz-ıl-mak|Mektup yazıldı.|Письмо было написано.
        Побудительный|yaz-dır-mak|Öğretmen çocuklara bir mektup yazdırdı.|Учитель попросил детей написать письмо.
        Возвратный|giy-in-mek|Çocuk giyindi.|Ребёнок оделся.
        Взаимный|yaz-ış-mak|Her hafta yazışıyoruz.|Мы переписываемся каждую неделю.
      `, [1, 2]),
      text('У пассива распространены -(I)l и -(I)n: açılmak, yıkanmak. У побудительного залога несколько вариантов: -DIr, -t, -Ir и другие. У возвратных и пассивных слов форма иногда совпадает. Например, Çocuk yıkandı обычно значит «ребёнок помылся», а Araba yıkandı — «машину помыли».'),
      heading('Действие как предмет или определение'),
      text(
        'Для «хочу сделать» подходит инфинитив на -mAk: Yüzmek istiyorum («хочу плавать»). Когда действию нужен падеж, часто используется основа с -mA: Yüzmeyi seviyorum («люблю плавать»). Свой субъект в таком обороте можно обозначить притяжательным окончанием: Gelmen lazım («тебе нужно прийти»).',
        'Причастие -(y)An описывает того, кто сам действует: gelen kişi («человек, который приходит»). Если определяем объект действия, часто служит -DIK с притяжательным окончанием: okuduğum kitap («книга, которую я читаю или прочитал»). Про будущее: okuyacağım kitap («книга, которую я буду читать»).',
        'Придаточное «что…» может стать именной формой с падежом: Onun geldiğini biliyorum («я знаю, что он пришёл»). Здесь onun показывает субъекта внутри придаточного, а -ni — винительный падеж при biliyorum.',
      ),
      heading('Как соединить несколько событий'),
      table('Деепричастные формы и связки', ['Значение', 'Форма', 'Пример', 'Перевод'], `
        когда произошло|-(y)IncA|Eve gelince ara.|Позвони, когда придёшь домой.
        пока, в процессе|-ken|Yemek yaparken müzik dinliyorum.|Я слушаю музыку, пока готовлю.
        сделав, и затем|-(y)Ip|Kitabı alıp çıktım.|Я взял книгу и вышел.
        каким способом|-(y)ArAk|Gülerek konuştu.|Он говорил, улыбаясь.
        прежде чем или не сделав|-mAdAn|Evden çıkmadan önce ara.|Позвони перед выходом из дома.
        после того как|-DIktAn sonra|Ders bittikten sonra eve gittik.|После урока мы пошли домой.
        причина и результат|çünkü, bu yüzden|Yorgunum, bu yüzden eve gidiyorum.|Я устал, поэтому иду домой.
        противопоставление|ama, fakat|Çay istiyorum ama kahve istemiyorum.|Я хочу чай, но не хочу кофе.
      `, [1, 2]),
      check(
        ['Скажите «книга, которую я прочитал».', 'Okuduğum kitap. -DIK получает притяжательное первого лица и ğ перед гласной.'],
        ['Скажите «Дверь открыли» без упоминания человека.', 'Kapı açıldı. Залог выражен -ıl.'],
        ['Скажите «После того как я поел, я вышел».', 'Yemek yedikten sonra çıktım.'],
      ),
    ],
  },
  {
    id: 'situations', title: 'Фразы для разговора, поездки и быта', level: 'A1–A2', sources: ['yedi'],
    lesson: { id: 'greetings', title: 'Приветствия и знакомство' },
    blocks: [
      text('Запоминайте фразы целиком, затем меняйте в них одно слово. Например, Bir çay alabilir miyim? превращается в Bir kahve alabilir miyim? Уходящий говорит человеку, который остаётся, Hoşça kal или более вежливое Hoşça kalın. Того, кто уходит, провожают фразой Güle güle.'),
      table('Разговорник для первых ситуаций', ['Ситуация', 'По-турецки', 'Перевод'], `
        Приветствие|Merhaba! Benim adım Ece.|Здравствуйте! Меня зовут Эдже.
        Знакомство|Nasılsınız? Memnun oldum.|Как вы? Приятно познакомиться.
        Повтор|Anlamadım. Tekrar eder misiniz?|Я не понял. Можете повторить?
        Темп речи|Biraz daha yavaş konuşabilir misiniz?|Можете говорить немного медленнее?
        Дорога|Affedersiniz, metro istasyonu nerede?|Извините, где станция метро?
        Маршрут|Düz gidin, sonra sağa dönün.|Идите прямо, потом поверните направо.
        Покупка|Bu ne kadar? Kartla ödeyebilir miyim?|Сколько это стоит? Можно заплатить картой?
        Кафе|Bir çay, lütfen. Hesabı alabilir miyim?|Один чай, пожалуйста. Можно счёт?
        Проживание|Rezervasyonum var. Odam kaçıncı katta?|У меня бронь. На каком этаже мой номер?
        Самочувствие|Kendimi iyi hissetmiyorum. Eczane nerede?|Я плохо себя чувствую. Где аптека?
        Помощь|Bana yardım edebilir misiniz?|Вы можете мне помочь?
        Прощание|Teşekkür ederim. Görüşürüz!|Спасибо. До встречи!
      `, [1]),
      check(
        ['Попросите чай, затем поменяйте заказ на воду.', 'Bir çay, lütfen. Bir su, lütfen.'],
        ['Спросите, где автобусная остановка.', 'Affedersiniz, otobüs durağı nerede?'],
      ),
    ],
  },
]

export const handbookReadings = [
  {
    level: 'A1', title: 'Cumartesi sabahı',
    paragraphs: [
      'Benim adım Ece. İstanbul’da küçük bir evde oturuyorum. Bugün cumartesi. Sabah saat dokuzda kahvaltı yapıyorum. Masada ekmek, peynir ve zeytin var. Çay içiyorum.',
      'Kahvaltıdan sonra annemle pazara gidiyorum. Pazar evimize yakın. İki kilo elma alıyoruz. Sonra parka gidiyoruz. Parkta arkadaşım Deniz var. Deniz’le biraz yürüyorum, sonra eve dönüyorum.',
    ],
    vocabulary: pairs(`oturmak|жить, проживать
      kahvaltı yapmak|завтракать
      evimize yakın|близко к нашему дому
      biraz|немного
      eve dönmek|возвращаться домой`),
    translation: 'Меня зовут Эдже. Я живу в небольшом доме в Стамбуле. Сегодня суббота. В девять утра я завтракаю. На столе есть хлеб, сыр и оливки. Я пью чай. После завтрака я иду с мамой на рынок. Рынок рядом с нашим домом. Мы покупаем два килограмма яблок. Потом мы идём в парк. В парке мой друг Дениз. Я немного гуляю с Денизом, а затем возвращаюсь домой.',
    questions: ['Во сколько завтракает Эдже?', 'Что они покупают на рынке?', 'Найдите форму «дома» или «в доме» и форму направления «домой».'],
    answers: ['В девять утра — saat dokuzda.', 'Два килограмма яблок — iki kilo elma.', 'Evde — «дома, в доме», eve — «домой».'],
    task: 'Расскажите о своём утре в трёх фразах. Укажите время и место.',
  },
  {
    level: 'A2', title: 'Vapur planı',
    paragraphs: [
      'Geçen pazar Deniz’le Kadıköy’e gitmek istedik. Sabah evden erken çıktık. Durağa vardığımızda otobüs çoktan geçmişti. Bir sonraki otobüs için on dakika bekledik. İskeleye vardık ama hava rüzgârlıydı. Görevli, vapurun bugün çalışmadığını söyledi.',
      'Biz de yakındaki küçük bir kafeye girdik. Deniz çorba, ben de bir sandviç aldım. Bu hafta sonu tekrar deneyeceğiz. Hava güzel olursa sabah vapura bineceğiz. Vapur yine çalışmazsa metroya gideriz.',
    ],
    vocabulary: pairs(`geçen pazar|в прошлое воскресенье
      durağa varmak|добраться до остановки
      iskele|причал
      görevli|сотрудник
      çalışmadığını söyledi|сказал, что не работает
      yine|снова
      vapura binmek|сесть на паром`),
    translation: 'В прошлое воскресенье мы с Денизом хотели поехать в Кадыкёй. Утром мы вышли из дома рано. Когда мы добрались до остановки, автобус уже проехал. Следующего ждали десять минут. Мы добрались до причала, но было ветрено. Сотрудник сказал, что паром сегодня не ходит. Тогда мы зашли в небольшое кафе поблизости. Дениз взял суп, а я — сэндвич. В эти выходные мы попробуем ещё раз. Если погода будет хорошей, утром сядем на паром. Если паром снова не будет ходить, поедем на метро.',
    questions: ['Сколько они ждали следующий автобус?', 'Куда они пошли после причала?', 'Найдите условие, при котором они поедут на метро.'],
    answers: ['Десять минут — on dakika.', 'В маленькое кафе поблизости — yakındaki küçük bir kafe.', 'Vapur yine çalışmazsa — «если паром снова не будет ходить».'],
    task: 'Опишите сорвавшийся план и новый план на выходные. Используйте -DI для событий и -AcAk для намерения.',
  },
  {
    level: 'B1', title: 'Kütüphaneye bırakılan not',
    paragraphs: [
      'Geçen hafta kütüphaneden aldığım kitabın arasında küçük bir not buldum. Notta, kitabı okuyan kişinin en sevdiği cümleyi yazıp notu bir sonraki okura bırakması isteniyordu. Önce bu fikri kimin bulduğunu merak ettim. Sonra kitaba geri döndüm ve beni düşündüren bir cümle seçtim.',
      'Kitabı iade ederken görevliye notu gösterdim. Daha önce böyle notlar gördüğünü, bazılarının yıllardır kitapların arasında dolaştığını söyledi. Bu küçük alışkanlık hoşuma gitti. Bir dahaki sefere ben de bir not bırakacağım. Belki hiç tanımadığım biri o cümleyi okur ve kitaba başka bir gözle bakar.',
    ],
    vocabulary: pairs(`arasında|между, среди
      bir sonraki okur|следующий читатель
      merak etmek|интересоваться, задаваться вопросом
      düşündürmek|заставлять задуматься
      iade etmek|возвращать
      başka bir gözle bakmak|взглянуть по-другому`),
    translation: 'На прошлой неделе я нашёл маленькую записку между страницами книги, которую взял в библиотеке. В записке читателя просили записать любимое предложение и оставить записку следующему читателю. Сначала мне стало любопытно, кто придумал эту идею. Потом я вернулся к книге и выбрал предложение, которое заставило меня задуматься. Возвращая книгу, я показал записку сотруднику. Он сказал, что уже видел такие записки и некоторые из них годами переходят из одной книги в другую. Мне понравилась эта маленькая привычка. В следующий раз я тоже оставлю записку. Может быть, незнакомый мне человек прочитает это предложение и взглянет на книгу по-другому.',
    questions: ['Что просили сделать в записке?', 'К кому относится kitabı okuyan kişi?', 'Какая форма передаёт «книгу, которую я взял»?'],
    answers: ['Записать любимое предложение и оставить записку следующему читателю.', 'К человеку, который читает книгу. Суффикс -(y)An описывает выполняющего действие.', 'Aldığım kitap. В тексте kitabın имеет родительный падеж, потому что дальше стоит arasında.'],
    task: 'Перескажите историю от лица следующего читателя. Используйте один оборот с -(y)An и один с -DIK.',
  },
]

export const handbookBooks = [
  {
    level: 'A1',
    items: [
      { title: 'Anahtar nerede? · Pusula A1.1', url: 'https://royalturkish.com/books/', note: 'Короткая история о поиске ключа с лексикой первых уроков.' },
      { title: 'İzmir’de bir hafta sonu · Pusula A1.2', url: 'https://royalturkish.com/books/', note: 'Иллюстрированный рассказ о выходных в Измире.' },
    ],
  },
  {
    level: 'A1–A2',
    items: [
      { title: 'Anadolu Hikâyeleri Dizisi · Yunus Emre Enstitüsü', url: 'https://www.yee.org.tr/tr/yayinlar/anadolu-hikayeleri-dizisi', note: 'Пять адаптированных книг для взрослых. После рассказов есть вопросы и задания.' },
      { title: 'Türkçenin Sesi Yunus Emre · A1–A2', url: 'https://yee.org.tr/api/yayinlar/turkcenin-sesi-yunus-emre-hikayeleri-a1-a2', note: 'Начальная адаптация историй о жизни Юнуса Эмре.' },
    ],
  },
  {
    level: 'A2–B1',
    items: [
      { title: 'Short Stories in Turkish for Beginners · Olly Richards', url: 'https://us.teachyourself.com/products/short-stories-in-turkish-for-beginners', note: 'Восемь адаптированных рассказов разных жанров с вопросами и словарём.' },
      { title: 'Kaçan Adam · Mafalda Ade', url: 'https://www.routledge.com/link/link/p/book/9780367204938', note: 'Короткий детектив для изучающих язык с лексикой и заданиями.' },
    ],
  },
  {
    level: 'B1–B2',
    items: [
      { title: 'Dede Korkut Hikâyeleri · Yunus Emre Enstitüsü', url: 'https://www.yee.org.tr/tr/yayinlar/dede-korkut-hikayeleri', note: 'Адаптированные эпические рассказы. На странице института есть образцы страниц.' },
      { title: 'The Routledge Intermediate Turkish Reader · Senel Symons', url: 'https://www.routledge.com/The-Routledge-Intermediate-Turkish-Reader/Symonsah2/p/book/9780415568173', note: 'Статьи о культуре и обществе для перехода к публицистике, с учебным аппаратом.' },
    ],
  },
  {
    level: 'C1–C2 и оригинальная проза',
    items: [
      { title: 'Türkçenin Sesi Yunus Emre · C1–C2', url: 'https://www.yee.org.tr/tr/yayinlar/turkcenin-sesi-yunus-emre-hikayeleri-c1-c2', note: 'Продвинутая адаптация литературных историй о Юнусе Эмре.' },
      { title: 'Semaver · Sait Faik Abasıyanık', url: 'https://www.iskultur.com.tr/semaver.aspx', note: 'Рассказы в оригинале. Для перехода к художественной прозе начните с одного рассказа и проверьте, получается ли следить за сюжетом.' },
    ],
  },
]
