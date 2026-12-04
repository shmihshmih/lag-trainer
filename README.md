# Lingua

Приложение на русском для самостоятельного изучения языков. В турецком и английском курсах по 24 урока A1–A2 в шести разделах с учебными диалогами, справочниками и практикой. Французский и испанский доступны как вводные модули по два урока. Язык меняется в верхней панели.

В турецкой частотной базе 3 600 слов, включая 221 глагол. Уроки дополняют её отобранными фразами. В словаре есть поиск на обоих языках, тематические фильтры, избранное и личные подборки. Доступны карточки, выбор перевода, письмо, грамматика, чтение диалогов и интервальное повторение. Результаты, прогресс и личные словари хранятся в `localStorage` отдельно для каждого курса.

## Как добавлять свои словари и слова

1. Выберите язык в верхней панели. Откройте **Словарь → Мои словари**.
2. Введите название, например «Поездка», и нажмите **Создать словарь**.
3. Чтобы добавить одну запись, заполните поля **Слово или фраза** и **Перевод** и нажмите **Добавить слово**.
4. Для списка раскройте **Импортировать список**. Вставьте два столбца из Excel или Google Sheets либо выберите CSV, TSV или TXT в UTF-8. Нажмите **Импортировать слова**.

Каждую пару размещайте на отдельной строке. В одном списке используйте один разделитель — табуляцию, точку с запятой или запятую. Заголовок `Слово;Перевод` необязателен. Значение с разделителем внутри заключите в двойные кавычки.

```csv
Слово;Перевод
bilet;билет
durak;остановка
otobüs;автобус
çay;"чай; чайный напиток"
```

При повторе слова остаётся уже сохранённая запись. Если в списке есть строка без слова или перевода, приложение покажет её номер и предложит исправить список. Личный словарь можно переименовать, а записи — изменить или удалить. **Тренировать** открывает карточки подборки. Этот же словарь можно выбрать в списке тем при тренировке письма или перевода.

Данные привязаны к текущему браузеру и адресу сайта. Для переноса держите исходный CSV или TSV и импортируйте его на новом адресе. Эта справка также доступна внутри приложения по ссылке **Мои словари → Как добавлять слова**.

## Как учить антонимы

Откройте **Словарь → Антонимы** в турецком курсе. В разделе 116 пар по шести темам. Слова показаны рядом с переводами. Для многозначных слов есть подсказки, например `açık — kapalı` для двери и `açık — koyu` для оттенка цвета.

Найдите пару на любом из двух языков или выберите тему. Кнопка **Тренировать пары** запускает упражнение по текущей подборке. Слова могут появляться в обоих направлениях, а после проверки видны оба перевода.

## Справочник по турецкому языку

Откройте **Справочник** в меню турецкого курса. Внутри полный алфавит с примерами, основные правила A1–A2, пять базовых глагольных форм и таблицы спряжения четырёх глаголов по шести лицам. Дальше идут сложные времена, залог и конструкции, которые помогают читать на B1. В конце тем есть задания с закрытыми ответами. Три встроенных текста A1, A2 и B1 можно прочитать с переводом, словарём и вопросами.

В главе **Книги по уровням** собраны ссылки на страницы издателей, от адаптированных историй A1 до книг C1–C2 и оригинальной прозы. [Anadolu Hikâyeleri (A1–A2)](https://www.yee.org.tr/tr/yayinlar/anadolu-hikayeleri-dizisi) · [Short Stories in Turkish for Beginners (A2–B1)](https://us.teachyourself.com/products/short-stories-in-turkish-for-beginners) · [Dede Korkut Hikâyeleri (B1–B2)](https://www.yee.org.tr/tr/yayinlar/dede-korkut-hikayeleri) · [Türkçenin Sesi Yunus Emre (C1–C2)](https://www.yee.org.tr/tr/yayinlar/turkcenin-sesi-yunus-emre-hikayeleri-c1-c2)

Основные источники по грамматике и написанию приведены в соответствующих главах. [A Student Grammar of Turkish](https://www.cambridge.org/core/books/student-grammar-of-turkish/D0A828262BA02D073DC39FC155874B2B) · [Turkish: An Essential Grammar](https://www.routledge.com/Turkish-An-Essential-Grammar/Gksel-Kerslake/p/book/9780415462693) · [Yedi İklim Türkçe](https://www.yee.org.tr/tr/yayinlar/yedi-iklim-turkce-seti) · [Правила TDK](https://yazim.tdk.gov.tr/content)

## Английский курс и учебник

Выберите **Английский** в верхней панели. Курс открывается по маршруту `/#/en`, а **Учебник** на главной курса ведёт в справочник `/#/en/handbook`. Есть 24 урока A1–A2, 3 600 частотных слов, в том числе 426 глаголов, и 90 пар антонимов. В английском доступны те же карточки, задания по грамматике, письмо, чтение диалогов, интервальное повторение и личные словари.

Учебник объясняет алфавит и чтение, артикли, порядок слов, предлоги, формы глагола и 12 распространённых моделей времени и вида. В нём есть таблицы по лицам, список неправильных глаголов, практические задания с ответами и три текста A1, A2 и B1 с переводом. Правила и типичные формулировки в основном ориентированы на британский английский. [British Council · A1–A2](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2) · [Cambridge Dictionary · IPA](https://dictionary.cambridge.org/help/phonetics.html) · [Raymond Murphy · Essential Grammar in Use](https://shop.cambridge.org/english/product/2700140113)

Раздел **Книги по уровням** содержит ссылки на адаптации и оригиналы, в том числе [Little Women (A1)](https://www.penguinreaders.co.uk/ladybird-books/little-women/), [Wonder (A2)](https://www.penguinreaders.co.uk/ladybird-books/wonder/), [A Tale of Two Cities (B1+)](https://www.penguinreaders.co.uk/ladybird-books/a-tale-of-two-cities/) и [The Adventures of Sherlock Holmes](https://www.gutenberg.org/ebooks/1661).

## Запуск и проверка

Рекомендуется Node.js 22.

```bash
npm ci
npm run dev
npm test
npm run test:coverage
npx playwright install chromium
npm run test:e2e
```

Для проверки в установленном Microsoft Edge задайте `PLAYWRIGHT_CHANNEL=msedge`. Браузерные тесты запускают производственную сборку по пути `/lag-trainer/`.

## GitHub Pages

Vite собирает сайт в `dist/`. Относительные пути к ресурсам и `HashRouter` поддерживают размещение в подкаталоге и открытие прямых ссылок на уроки после перезагрузки. Например, путь к уроку выглядит как `/lag-trainer/#/tr/course/greetings`.

В репозитории выберите **Settings → Pages → Build and deployment → Source → GitHub Actions**. После отправки исходников в `main` workflow проверит приложение, загрузит сборку и развернёт сайт. Его URL появится в результате шага публикации. [Документация GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Как добавить язык

- Реализуйте тип `Course` из [src/data/types.ts](src/data/types.ts). Добавьте язык, локаль произношения, темы, уроки и функцию загрузки слов. Идентификаторы языка, уроков и слов должны оставаться стабильными после обновлений.
- Зарегистрируйте курс в массиве `courses` в [src/data/courses.ts](src/data/courses.ts). Он появится в переключателе автоматически. Вводные курсы в [src/data/starters.ts](src/data/starters.ts) показывают компактный вариант.
- Компоненты загружают данные через TanStack Query. GraphQL.js выполняет запросы к [схеме](src/api/schema.graphql) прямо в браузере. Для GitHub Pages отдельный сервер не требуется. Расширенный словарь загружается по запросу.

## Источники и лицензии

- [FrequencyWords, Turkish 2018](https://github.com/hermitdave/FrequencyWords/tree/master/content/2018/tr) by Hermit Dave, частотные данные из OpenSubtitles 2018, CC BY-SA 4.0.
- [Русский Викисловарь, турецкий раздел](https://ru.wiktionary.org/wiki/Категория:Турецкий_язык), через [выгрузку Kaikki](https://kaikki.org/ruwiktionary/Турецкий/index.html). Русские толкования и категории. Для истории авторов откройте статью слова в Викисловаре. Использован снимок Kaikki от 2 ноября 2026 года.
- Объединённый файл `src/data/generated/tr-words.json` распространяется по [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ru). Из исходников отобраны словарные формы, которым нашёлся русский перевод. Список отсортирован по месту формы в субтитрах. Для глаголов берётся частотность инфинитива. Переводы тематических карточек дополняют эту базу.
- Английский файл `src/data/generated/en-words.json` также распространяется по [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ru). В нём объединены [FrequencyWords, English 2018](https://github.com/hermitdave/FrequencyWords/tree/master/content/2018/en) и [определения английских слов из русского Викисловаря через Kaikki](https://kaikki.org/ruwiktionary/Английский/index.html). Словарные формы отфильтрованы и отсортированы по частотности, а отдельные значения уточнены в тематических карточках.
- [Материалы Yunus Emre Enstitüsü A1–A2](https://www.yee.org.tr/en/yayinlar/turkce-ogreniyorum-1-ders-kitabi) и [программа Durham University](https://durham.ac.uk/media/durham-university/research-/research-centres/centre-for-foreign-language-study/Turkish_Course-Content-Summary.pdf) использованы как ориентиры для порядка тем. Правила, примеры, диалоги и задания написаны для приложения.
- Базовые пары антонимов сверены с [материалами по турецкому языку Министерства образования Турции](https://siirt.meb.gov.tr/meb_iys_dosyalar/2020_11/02115424_3.SYnYf.pdf#page=2) и [примерами в сборнике Türk Dil Kurumu](https://tdk.gov.tr/wp-content/uploads/2022/12/1236-2.-Turk-Dil-Bilgisi-Toplantilari-2-Bildiriler.pdf#page=143). Подборка, русские переводы и контексты составлены для приложения.
- [Панорама Стамбула](src/assets/istanbul.jpg) создана встроенным ImageGen. [Запрос для иллюстрации](#запрос-для-иллюстрации)
- [Панорама Лондона](src/assets/london.jpg) создана встроенным ImageGen. [Запрос для английской обложки](#запрос-для-английской-обложки)

Приложение содержит готовый словарь. Для его пересборки передайте скрипту два локальных файла, частотный список и выгрузку Kaikki в JSONL.

```bash
npm run dictionary:build -- path/to/tr_50k.txt path/to/turkish.jsonl
npm run dictionary:build:en -- path/to/en_50k.txt path/to/english.jsonl
```

### Запрос для иллюстрации

> Editorial travel photograph for a Turkish language-learning dashboard banner, extremely wide composition. Istanbul at dusk from across the Bosphorus, historical Sultanahmet mosque silhouette and delicate minarets, densely layered old town, subtle waterfront and a small ferry, warm dusty rose and red sunset with cloud texture and pale amber at the horizon, deep burgundy and plum shadows. Skyline and all architectural detail across the middle-right and far right, framed to read on a wide horizontal crop. The entire left third is dark burgundy low-contrast open sky and water, free of landmarks, for an app headline overlay. Premium travel editorial, photographic realism, graceful natural depth. No text, graphics, flags, watermarks, borders, or user interface.

### Запрос для английской обложки

> Editorial travel photograph for a British English language-learning dashboard banner, extremely wide horizontal composition. London viewed across the Thames from the South Bank at dusk, recognisable accurate Palace of Westminster and the authentic Elizabeth Tower on the far right, a subtle suggestion of Westminster Bridge, realistic British city lighting, warm honey gold lights on the architecture, rich deep plum blue and charcoal dusk sky, subdued pink near the horizon. Buildings and visual detail sit in the middle-right and far right of the frame. The left 45 percent is very dark low-contrast open sky and river for a large white UI heading. Premium travel editorial, photographic realism, graceful natural depth. No text, graphics, logos, watermarks, borders, or user interface.
