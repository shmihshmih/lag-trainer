import { group } from './antonym-group'

export const englishAntonyms = [
  group('features', 'Признаки и качества', 'sparkles', `
    big|большой|small|маленький
    long|длинный|short|короткий|О длине.
    tall|высокий|short|невысокий|О росте человека.
    high|высокий|low|низкий|О высоте или уровне.
    wide|широкий|narrow|узкий
    deep|глубокий|shallow|мелкий, неглубокий
    thick|толстый|thin|тонкий|Об объёмном предмете.
    heavy|тяжёлый|light|лёгкий|О весе.
    hard|твёрдый|soft|мягкий|На ощупь.
    smooth|гладкий|rough|шероховатый|О поверхности.
    sharp|острый|blunt|тупой|О лезвии или карандаше.
    straight|прямой|crooked|кривой
    clean|чистый|dirty|грязный
    light|светлый|dark|тёмный|О цвете или освещении.
    old|старый|new|новый|О вещах.
    beautiful|красивый|ugly|некрасивый
  `),
  group('states', 'Состояния и ощущения', 'heart', `
    hot|горячий|cold|холодный
    wet|мокрый|dry|сухой
    sweet|сладкий|bitter|горький|О вкусе.
    fresh|свежий|stale|чёрствый, несвежий|О хлебе.
    raw|сырой|cooked|приготовленный|О продуктах.
    full|полный|empty|пустой|О ёмкости.
    open|открытый|closed|закрытый|О двери или магазине.
    awake|бодрствующий|asleep|спящий
    alive|живой|dead|мёртвый
    happy|счастливый|sad|грустный
    calm|спокойный|nervous|нервничающий
    quiet|тихий|noisy|шумный|О помещении или улице.
    comfortable|удобный|uncomfortable|неудобный
    healthy|здоровый|ill|больной|О человеке.
    safe|безопасный|dangerous|опасный
  `),
  group('time', 'Время и количество', 'calendar', `
    early|рано|late|поздно
    before|до, раньше|after|после, потом
    first|первый|last|последний
    past|прошлое|future|будущее
    day|день|night|ночь
    fast|быстрый|slow|медленный
    always|всегда|never|никогда
    frequent|частый|rare|редкий
    temporary|временный|permanent|постоянный
    more|больше|less|меньше|О количестве.
    maximum|максимум|minimum|минимум
    even|чётный|odd|нечётный|О числе.
  `),
  group('place', 'Место и направление', 'map', `
    right|право|left|лево|О направлении.
    up|вверх|down|вниз
    in|внутрь|out|наружу|О движении.
    inside|внутри|outside|снаружи
    near|близко|far|далеко
    above|над|below|под, ниже
    front|передняя часть|back|задняя часть
    north|север|south|юг
    east|восток|west|запад
    entrance|вход|exit|выход
    forwards|вперёд|backwards|назад
  `),
  group('actions', 'Действия и изменения', 'activity', `
    come|приходить|go|уходить|Относительно точки отсчёта.
    enter|входить|leave|выходить|О помещении.
    start|начинать|finish|заканчивать
    open|открывать|close|закрывать|Действие, например с дверью.
    sit down|садиться|stand up|вставать
    push|толкать|pull|тянуть
    buy|покупать|sell|продавать
    lend|давать взаймы|borrow|брать взаймы
    put on|надевать|take off|снимать|Об одежде.
    fill|наполнять|empty|опустошать|О ёмкости.
    add|добавлять|remove|убирать
    increase|увеличивать|decrease|уменьшать
    heat|нагревать|cool|охлаждать
    freeze|замерзать|melt|таять|О воде и льде.
    remember|помнить|forget|забывать
    find|находить|lose|терять|О вещи.
    win|выигрывать|lose|проигрывать|В игре или соревновании.
    laugh|смеяться|cry|плакать
    accept|принимать|reject|отклонять|О предложении или заявке.
    agree|соглашаться|disagree|возражать, не соглашаться
  `),
  group('people', 'Люди, общение и оценка', 'users', `
    young|молодой|old|пожилой|О людях.
    rich|богатый|poor|бедный
    strong|сильный|weak|слабый
    kind|добрый|cruel|жестокий
    polite|вежливый|rude|грубый
    honest|честный|dishonest|нечестный
    patient|терпеливый|impatient|нетерпеливый
    friend|друг|enemy|враг
    peace|мир|war|война
    good|хороший|bad|плохой
    right|правильный|wrong|неправильный|Об ответе.
    easy|лёгкий|difficult|трудный|О задании.
    cheap|дешёвый|expensive|дорогой
    possible|возможный|impossible|невозможный
    true|верный|false|ложный|Об утверждении.
    formal|официальный|informal|неформальный
  `),
]
