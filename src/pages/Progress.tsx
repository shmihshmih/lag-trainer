import { Bookmark, CheckCircle2, Flame, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTitle, ProgressBar } from '../components/ui'
import { handbookLoader } from '../data/handbooks'
import { useStudy } from '../study/context'
import { dailyGoal, dayKey, dueWords, streak } from '../study/progress'

export function ProgressPage() {
  const { course, progress, lessons, base } = useStudy()
  const complete = lessons.filter((lesson) => progress.completed.includes(lesson.id)).length
  const learned = Object.values(progress.words).filter(({ box }) => box >= 3).length
  const due = dueWords(progress).length
  const today = new Date()
  const current = progress.days[dayKey(today)] ?? 0
  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - 6 + index)
    return { day: dayKey(date), label: date.toLocaleDateString('ru-RU', { weekday: 'short' }),
      count: progress.days[dayKey(date)] ?? 0 }
  })
  return <>
    <PageTitle title="Мой прогресс">Результаты курса «{course.name}» на этом устройстве.</PageTitle>
    <div className="stat-grid">
      {[
        { icon: CheckCircle2, color: 'sage', value: `${complete}/${lessons.length}`, label: 'Уроков пройдено' },
        { icon: Flame, color: 'gold', value: streak(progress.days), label: 'Дней подряд' },
        { icon: Bookmark, color: 'rose', value: learned, label: 'Слов закреплено' },
        { icon: Target, color: 'sage', value: progress.attempted ? Math.round(progress.correct / progress.attempted * 100) + '%' : '—', label: 'Верных ответов' },
      ].map(({ icon: Icon, color, value, label }) => <div className="panel stat-card" key={label}>
        <span className={'feature-icon ' + color}><Icon size={22} aria-hidden="true" /></span>
        <strong>{value}</strong><span>{label}</span>
      </div>)}
    </div>
    <div className="unit-grid">
      <section className="panel content-panel">
        <h2>Последние 7 дней</h2>
        <div className="week-activity" aria-label="Количество заданий по дням">
          {weekly.map(({ day, label, count }) => <div key={day} className={count ? 'day active-day' : 'day'}
            aria-label={`${day}, заданий: ${count}`}><b>{count}</b><span>{label}</span></div>)}
        </div>
        <p>Сегодня выполнено {current} из {dailyGoal} заданий.</p>
        <ProgressBar value={Math.min(100, Math.round(current / dailyGoal * 100))} label="Цель на сегодня" />
      </section>
      <section className="panel content-panel"><h2>Повторение слов</h2>
        <p>Доступно к повторению: <strong>{due}</strong>. После ответа карточка снова появится, когда наступит срок повторения.</p>
        <Link className="button button-primary" to={base + '/practice?mode=review'}>К повторению</Link>
      </section>
    </div>
  </>
}

export function Guide() {
  const { course, base } = useStudy()
  return <article className="reading-width">
    <PageTitle title="Как учиться в своём темпе">Достаточно начать с 10–15 минут за занятие.</PageTitle>
    <section className="panel content-panel">
      <h2>План занятия</h2>
      <ol className="guide-list">
        <li><strong>Повторите знакомые слова.</strong> Откройте карточки, срок повторения которых подошёл. Скажите перевод до того, как перевернёте карточку.</li>
        <li><strong>Возьмите один небольшой урок.</strong> Прочитайте правило и примеры, затем проговорите несколько фраз. Выполните проверку, когда будете готовы.</li>
        <li><strong>Примените материал.</strong> Сыграйте диалог по ролям или напишите три свои фразы. Сохраните нужные слова в избранное.</li>
        <li><strong>Вернитесь позже.</strong> После паузы начните с повторения или с любого интересного вам урока.</li>
      </ol>
      <div className="button-row">
        <Link to={base + '/course'} className="button button-primary">Открыть курс</Link>
        {handbookLoader(course.id) && <Link to={base + '/handbook'} className="button button-soft">Открыть справочник</Link>}
      </div>
    </section>
    <section className="panel content-panel"><h2>Этапы курса</h2>
      {course.units.map((unit) => <details className="rule" key={unit.id}>
        <summary>{unit.level} · {unit.title}</summary>
        <ul className="guide-list">{unit.lessons.map((lesson) => <li key={lesson.id}>{lesson.goal}</li>)}</ul>
      </details>)}
    </section>
    <section className="panel content-panel" id="personal-dictionaries">
      <h2>Как добавлять свои слова и словари</h2>
      <ol className="guide-list">
        <li>Выберите изучаемый язык. Откройте <strong>Словарь → Мои словари</strong>, введите название, например «Поездка», и нажмите <strong>Создать словарь</strong>.</li>
        <li>Для одной записи заполните поля <strong>Слово или фраза</strong> и <strong>Перевод</strong>. Затем нажмите <strong>Добавить слово</strong>.</li>
        <li>Для списка раскройте <strong>Импортировать список</strong>. Вставьте два столбца из таблицы или выберите CSV, TSV или TXT в UTF-8. Можно начать с заголовка «Слово;Перевод». Нажмите <strong>Импортировать слова</strong>.</li>
        <li>Отдельные записи можно исправить кнопкой с карандашом. Чтобы начать практику, нажмите <strong>Тренировать</strong> или выберите свой словарь в списке тем при запуске упражнения.</li>
      </ol>
      <pre className="import-example">{course.id === 'en' ? 'Слово;Перевод\nticket;билет\nbus stop;остановка\nbus;автобус'
        : 'Слово;Перевод\nbilet;билет\ndurak;остановка\notobüs;автобус'}</pre>
      <p>Используйте один разделитель во всём списке. Подойдут табуляция, точка с запятой и запятая. Если разделитель встречается в переводе, возьмите перевод в двойные кавычки. Повторяющиеся слова в одном словаре пропускаются, а сохранённый перевод остаётся прежним.</p>
      <p>Личные словари хранятся в текущем браузере для этого адреса сайта. Сохраните исходные файлы, чтобы перенести слова в другой браузер или после публикации сайта.</p>
      <Link to={base + '/dictionary/mine'} className="button button-primary">Открыть мои словари</Link>
    </section>
    {course.id === 'tr' && <section className="panel content-panel"><h2>Источники</h2>
      <p>Уроки и диалоги составлены для этого курса. Частотная лексика использует открытые данные OpenSubtitles 2018 через FrequencyWords и определения авторов русского Викисловаря через Kaikki. Словарь отфильтрован и дополнен учебными переводами.</p>
      <ul className="guide-list">
        <li><a href="https://github.com/hermitdave/FrequencyWords">FrequencyWords</a> и <a href="https://kaikki.org/ruwiktionary/Турецкий/index.html">выгрузка Викисловаря от Kaikki</a> · данные словаря <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ru">CC BY-SA 4.0</a></li>
        <li><a href="https://www.yee.org.tr/en/yayinlar/turkce-ogreniyorum-1-ders-kitabi">Yunus Emre Enstitüsü · программа A1–A2</a></li>
        <li><a href="https://durham.ac.uk/media/durham-university/research-/research-centres/centre-for-foreign-language-study/Turkish_Course-Content-Summary.pdf">Durham University · последовательность тем турецкого курса</a></li>
      </ul>
    </section>}
    {course.id === 'en' && <section className="panel content-panel"><h2>Источники</h2>
      <p>Английские уроки, диалоги и задания составлены для приложения. Частотный словарь использует данные субтитров и русского Викисловаря.</p>
      <ul className="guide-list">
        <li><a href="https://github.com/hermitdave/FrequencyWords/tree/master/content/2018/en">FrequencyWords · английские субтитры</a></li>
        <li><a href="https://kaikki.org/ruwiktionary/Английский/index.html">Английский раздел русского Викисловаря через Kaikki</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ru">CC BY-SA 4.0</a></li>
        <li><Link to={base + '/handbook#sources'}>Учебники и источники справочника</Link></li>
      </ul>
    </section>}
  </article>
}
