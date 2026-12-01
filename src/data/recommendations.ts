/**
 * Рекомендательные письма медицинских организаций.
 * Сканы: src/assets/recommendations/<scan>.jpg и <scan>-thumb.jpg (480x660).
 * Цитаты на языке письма дословные, остальные языки - перевод (original указывает языки оригинала).
 */
import type { Language } from '../locales/translations'

type Localized = Record<Language, string>

export interface Recommendation {
  id: string
  org: Localized
  quote: Localized
  signer: Localized
  position: Localized
  date: string
  /** Языки, на которых подписано само письмо */
  original: Language[]
  /** Какой скан показывать на каждом языке */
  scan: Localized
}

const same = (s: string): Localized => ({ RU: s, KZ: s, EN: s })
const director: Localized = { RU: 'Директор', KZ: 'Директор', EN: 'Director' }

const letters: Recommendation[] = [
  {
    id: 'gp21',
    org: { RU: 'Городская поликлиника №21, Алматы', KZ: '№21 қалалық емхана, Алматы', EN: 'City Polyclinic No. 21, Almaty' },
    quote: {
      RU: 'Опираясь на опыт использования системы qMed AI… считаем целесообразным её применение в работе организаций первичной медико-санитарной помощи Республики Казахстан и рекомендуем дальнейшее распространение платформы.',
      KZ: 'qMed AI жүйесін пайдалану тәжірибесіне сүйене отырып, оның Қазақстан Республикасындағы медициналық-санитариялық алғашқы көмек ұйымдарының жұмысында қолданылуын орынды деп санаймыз және одан әрі таралуын ұсынамыз.',
      EN: 'Based on our experience of using the qMed AI system… we consider it appropriate for use by primary health care organizations of the Republic of Kazakhstan and recommend the further rollout of the platform.',
    },
    signer: { RU: 'Кудабаев Е.Ш.', KZ: 'Кудабаев Е.Ш.', EN: 'Kudabayev Ye.Sh.' },
    position: director,
    date: '16.11.2026',
    original: ['RU', 'KZ'],
    scan: { RU: 'gp21-ru', KZ: 'gp21-kz', EN: 'gp21-ru' },
  },
  {
    id: 'kaznmu',
    org: { RU: 'Центр ПМСП и диагностики КазНМУ им. С. Д. Асфендиярова', KZ: 'С. Ж. Асфендияров атындағы ҚазҰМУ МСАК және диагностика орталығы', EN: 'Primary Care and Diagnostics Center, Asfendiyarov KazNMU' },
    quote: {
      RU: 'Мы считаем систему qMed AI перспективным решением, направленным на совершенствование профилактической работы и управление здоровьем населения, и рекомендуем её организациям первичной медико-санитарной помощи.',
      KZ: 'qMed AI жүйесін профилактикалық жұмысты жетілдіруге және халық денсаулығын басқаруға бағытталған перспективалы шешім деп санаймыз және оны медициналық-санитариялық алғашқы көмек ұйымдарына ұсынамыз.',
      EN: 'We consider the qMed AI system a promising solution aimed at improving preventive work and managing population health, and we recommend it to primary health care organizations.',
    },
    signer: { RU: 'Рахальская Н.Н.', KZ: 'Рахальская Н.Н.', EN: 'Rakhalskaya N.N.' },
    position: { RU: 'Главный врач', KZ: 'Бас дәрігер', EN: 'Chief Physician' },
    date: '17.11.2026',
    original: ['RU'],
    scan: same('kaznmu'),
  },
  {
    id: 'gp29',
    org: { RU: 'Городская поликлиника №29, Алматы', KZ: '№29 қалалық емхана, Алматы', EN: 'City Polyclinic No. 29, Almaty' },
    quote: {
      RU: 'Принимая во внимание потенциал платформы в развитии медицинского наблюдения и поддержке участия пациентов в профилактике заболеваний, рекомендуем её организациям первичной медико-санитарной помощи Республики Казахстан.',
      KZ: 'Платформаның медициналық бақылауды дамытудағы және пациенттердің аурулардың алдын алуға қатысуын қолдаудағы әлеуетін ескере отырып, оны Қазақстан Республикасының медициналық-санитариялық алғашқы көмек ұйымдарына ұсынамыз.',
      EN: 'Considering the platform’s potential for developing medical monitoring and supporting patients’ participation in disease prevention, we recommend it to primary health care organizations of the Republic of Kazakhstan.',
    },
    signer: { RU: 'Куанышов А.О.', KZ: 'Куанышов А.О.', EN: 'Kuanyshov A.O.' },
    position: director,
    date: '16.11.2026',
    original: ['RU'],
    scan: same('gp29'),
  },
]

const scans = import.meta.glob<string>('../assets/recommendations/*.jpg', { eager: true, import: 'default' })
const src = (name: string) => scans[`../assets/recommendations/${name}.jpg`]

export function getRecommendations(lang: Language) {
  return letters.map((l) => ({
    id: l.id,
    org: l.org[lang],
    quote: l.quote[lang],
    signer: l.signer[lang],
    position: l.position[lang],
    date: l.date,
    translated: !l.original.includes(lang),
    thumb: src(`${l.scan[lang]}-thumb`),
    full: src(l.scan[lang]),
  }))
}
