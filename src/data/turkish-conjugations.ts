export const personalPronouns = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar'] as const

export const tenseColumns = [
  'Сейчас · -(I)yor',
  'Обычно · -(A/I)r',
  'Прошедшее · -DI',
  'Узналось · -mIş',
  'Будущее · -(y)AcAk',
] as const

type Verb = {
  infinitive: string
  meaning: string
  forms: readonly (readonly [string, string, string, string, string])[]
}

export const handbookVerbs: readonly Verb[] = [
  {
    infinitive: 'gelmek', meaning: 'приходить',
    forms: [
      ['geliyorum', 'gelirim', 'geldim', 'gelmişim', 'geleceğim'],
      ['geliyorsun', 'gelirsin', 'geldin', 'gelmişsin', 'geleceksin'],
      ['geliyor', 'gelir', 'geldi', 'gelmiş', 'gelecek'],
      ['geliyoruz', 'geliriz', 'geldik', 'gelmişiz', 'geleceğiz'],
      ['geliyorsunuz', 'gelirsiniz', 'geldiniz', 'gelmişsiniz', 'geleceksiniz'],
      ['geliyorlar', 'gelirler', 'geldiler', 'gelmişler', 'gelecekler'],
    ],
  },
  {
    infinitive: 'yapmak', meaning: 'делать',
    forms: [
      ['yapıyorum', 'yaparım', 'yaptım', 'yapmışım', 'yapacağım'],
      ['yapıyorsun', 'yaparsın', 'yaptın', 'yapmışsın', 'yapacaksın'],
      ['yapıyor', 'yapar', 'yaptı', 'yapmış', 'yapacak'],
      ['yapıyoruz', 'yaparız', 'yaptık', 'yapmışız', 'yapacağız'],
      ['yapıyorsunuz', 'yaparsınız', 'yaptınız', 'yapmışsınız', 'yapacaksınız'],
      ['yapıyorlar', 'yaparlar', 'yaptılar', 'yapmışlar', 'yapacaklar'],
    ],
  },
  {
    infinitive: 'okumak', meaning: 'читать',
    forms: [
      ['okuyorum', 'okurum', 'okudum', 'okumuşum', 'okuyacağım'],
      ['okuyorsun', 'okursun', 'okudun', 'okumuşsun', 'okuyacaksın'],
      ['okuyor', 'okur', 'okudu', 'okumuş', 'okuyacak'],
      ['okuyoruz', 'okuruz', 'okuduk', 'okumuşuz', 'okuyacağız'],
      ['okuyorsunuz', 'okursunuz', 'okudunuz', 'okumuşsunuz', 'okuyacaksınız'],
      ['okuyorlar', 'okurlar', 'okudular', 'okumuşlar', 'okuyacaklar'],
    ],
  },
  {
    infinitive: 'gitmek', meaning: 'идти, ехать, уходить',
    forms: [
      ['gidiyorum', 'giderim', 'gittim', 'gitmişim', 'gideceğim'],
      ['gidiyorsun', 'gidersin', 'gittin', 'gitmişsin', 'gideceksin'],
      ['gidiyor', 'gider', 'gitti', 'gitmiş', 'gidecek'],
      ['gidiyoruz', 'gideriz', 'gittik', 'gitmişiz', 'gideceğiz'],
      ['gidiyorsunuz', 'gidersiniz', 'gittiniz', 'gitmişsiniz', 'gideceksiniz'],
      ['gidiyorlar', 'giderler', 'gittiler', 'gitmişler', 'gidecekler'],
    ],
  },
]
