/**
 * Рекомендательные письма медицинских организаций.
 * Сканы: src/assets/recommendations/<scan>.jpg (или <scan>-1.jpg, <scan>-2.jpg для нескольких страниц)
 * и <scan>-thumb.jpg (480x660, первая страница).
 * Все письма показываются на каждом языке сайта. Если письмо прислали на двух языках,
 * это одна карточка с двумя версиями (versions), в просмотре между ними есть переключатель.
 * Цитаты дословные на языках из official, на остальных - перевод.
 */
import type { Language } from '../locales/translations'

type Localized = Record<Language, string>

export type LetterLang = 'RU' | 'KZ'

export interface LetterVersion {
  lang: LetterLang
  scan: string
  /** Число страниц скана */
  pages?: number
}

export interface Recommendation {
  id: string
  org: Localized
  quote: Localized
  signer: Localized
  position: Localized
  date: string
  /** Языки, на которых есть официальный текст цитаты */
  official: Language[]
  /** Сканы письма: по одному на каждый язык, на котором оно подписано */
  versions: LetterVersion[]
  /** Короткий факт из письма для плашки на карточке */
  fact?: Localized
}

const director: Localized = { RU: 'Директор', KZ: 'Директор', EN: 'Director' }

const letters: Recommendation[] = [
  {
    id: 'karatal',
    org: {
      RU: 'Каратальская центральная районная больница, область Жетісу',
      KZ: 'Қаратал аудандық орталық ауруханасы, Жетісу облысы',
      EN: 'Karatal Central District Hospital, Zhetysu Region',
    },
    quote: {
      RU: 'Опираясь на международную практику и первые локальные успехи, дальнейшее и масштабное внедрение программы является обоснованным и стратегически выгодным шагом для системы здравоохранения Республики Казахстан.',
      KZ: 'Халықаралық тәжірибе мен алғашқы жергілікті жетістіктерге сүйенсек, бағдарламаны одан әрі кең ауқымда енгізу Қазақстан Республикасының денсаулық сақтау жүйесі үшін негізделген әрі стратегиялық тұрғыдан тиімді қадам болып табылады.',
      EN: 'Based on international practice and the first local successes, further large-scale implementation of the program is a justified and strategically beneficial step for the healthcare system of the Republic of Kazakhstan.',
    },
    fact: {
      RU: 'В работе с 17.07.2025 · 619 пациентов',
      KZ: '17.07.2025 бастап жұмыста · 619 пациент',
      EN: 'In use since 17.07.2025 · 619 patients',
    },
    signer: { RU: 'Орымбаев С.Д.', KZ: 'Орымбаев С.Д.', EN: 'Orymbayev S.D.' },
    position: { RU: 'И.о. директора', KZ: 'Директордың м.а.', EN: 'Acting Director' },
    date: '28.10.2025',
    official: ['RU'],
    versions: [{ lang: 'RU', scan: 'karatal', pages: 2 }],
  },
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
    official: ['RU', 'KZ'],
    versions: [
      { lang: 'KZ', scan: 'gp21-kz' },
      { lang: 'RU', scan: 'gp21-ru' },
    ],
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
    official: ['RU'],
    versions: [{ lang: 'RU', scan: 'kaznmu' }],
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
    official: ['RU'],
    versions: [{ lang: 'RU', scan: 'gp29' }],
  },
]

const scans = import.meta.glob<string>('../assets/recommendations/*.jpg', { eager: true, import: 'default' })
const src = (name: string) => scans[`../assets/recommendations/${name}.jpg`]

/** Сначала версия на языке сайта, иначе русская */
function ordered(versions: LetterVersion[], lang: Language) {
  const first = versions.find((v) => v.lang === lang) ?? versions.find((v) => v.lang === 'RU') ?? versions[0]
  return [first, ...versions.filter((v) => v !== first)]
}

export function getRecommendations(lang: Language) {
  return letters.map((l) => ({
    id: l.id,
    org: l.org[lang],
    quote: l.quote[lang],
    signer: l.signer[lang],
    position: l.position[lang],
    date: l.date,
    translated: !l.official.includes(lang),
    fact: l.fact?.[lang],
    versions: ordered(l.versions, lang).map((v) => ({
      lang: v.lang,
      thumb: src(`${v.scan}-thumb`),
      pages: v.pages ? Array.from({ length: v.pages }, (_, i) => src(`${v.scan}-${i + 1}`)) : [src(v.scan)],
    })),
  }))
}
