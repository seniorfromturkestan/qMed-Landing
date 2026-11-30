/**
 * Команда qMed AI.
 * Фото: src/assets/team/<id>.jpg, формат 4:5 (480x600). Чтобы добавить человека, положите фото и допишите объект.
 * Состав и должности: презентация Demo Day (ноябрь 2026), имена на RU/KZ: презентация для МЗ РК.
 */
import type { Language } from '../locales/translations'

type Localized = Record<Language, string>

export interface TeamMember {
  id: string
  /** Имя: на RU/KZ и на EN */
  name: { local: string; en: string }
  role: Localized
  /** Короткая биография (только для руководителей) */
  bio?: Localized
  lead?: boolean
  /** Не показывать на сайте */
  hidden?: boolean
}

const same = (s: string): Localized => ({ RU: s, KZ: s, EN: s })

const members: TeamMember[] = [
  {
    id: 'nurlan-biimbet', lead: true,
    name: { local: 'Нұрлан Биімбет', en: 'Nurlan Biimbet' },
    role: same('Founder / CEO'),
    bio: {
      RU: 'Стипендиат «Болашак», выпускник РАНХиГС. Опыт работы в акимате Алматы и общественном секторе',
      KZ: '«Болашақ» стипендиаты, РАНХиГС түлегі. Алматы әкімдігінде және қоғамдық секторда жұмыс тәжірибесі бар',
      EN: 'Bolashak scholar and RANEPA graduate with experience in the Almaty city administration and the public sector',
    },
  },
  {
    id: 'leyla-muratbekqyzy', lead: true,
    name: { local: 'Лейла Мұратбекқызы', en: 'Leyla Muratbekqyzy' },
    role: same('CPO / Co-founder'),
    bio: { RU: '5 лет в разработке цифровых продуктов', KZ: 'Цифрлық өнімдер саласында 5 жыл тәжірибе', EN: '5 years in digital product' },
  },
  {
    id: 'salim-berkinbayev', lead: true,
    name: { local: 'Сәлім Беркінбаев', en: 'Salim Berkinbayev' },
    role: { RU: 'Co-founder / Главный методолог', KZ: 'Co-founder / Бас әдіскер', EN: 'Co-founder / Chief Methodologist' },
    bio: {
      RU: 'Доктор медицинских наук, профессор. Более 45 лет в медицине и кардиологии',
      KZ: 'Медицина ғылымдарының докторы, профессор. Медицина мен кардиологияда 45 жылдан астам',
      EN: 'Professor, Doctor of Medical Sciences. 45+ years in medicine and cardiology',
    },
  },
  {
    id: 'almas-kenessary', lead: true, hidden: true, // есть в презентации для МЗ РК, нет в презентации Demo Day
    name: { local: 'Алмас Кенесары', en: 'Almas Kenessary' },
    role: same('Co-founder / CBDO'),
    bio: {
      RU: 'MD, PhD. Более 15 лет в управлении life sciences: партнёрства, инвестиции, масштабирование',
      KZ: 'MD, PhD. Life sciences басқаруында 15 жылдан астам: серіктестік, инвестиция, масштабтау',
      EN: 'MD, PhD. 15+ years in life sciences management: partnerships, investment, scaling',
    },
  },
  {
    id: 'nursat-bakyt', lead: true,
    name: { local: 'Нұрсәт Бақыт', en: 'Nursat Bakyt' },
    role: same('CTO / Co-founder'),
    bio: { RU: '7 лет в технологиях', KZ: 'Технология саласында 7 жыл тәжірибе', EN: '7 years in technology' },
  },
  {
    id: 'assan-ali', lead: true,
    name: { local: 'Асан Әлі', en: 'Assan Ali' },
    role: same('COO / Co-founder'),
  },
  {
    id: 'didar-bitmanov', lead: true,
    name: { local: 'Дидар Битманов', en: 'Didar Bitmanov' },
    role: same('CGRO / Co-founder'),
    bio: {
      RU: 'BACE, DBA. Более 8 лет в Министерстве здравоохранения РК, работа с госорганами и регуляторикой',
      KZ: 'BACE, DBA. ҚР Денсаулық сақтау министрлігінде 8 жылдан астам, мемлекеттік органдармен және реттеумен жұмыс',
      EN: 'BACE, DBA. 8+ years at the Ministry of Health of Kazakhstan, government and regulatory affairs',
    },
  },
  { id: 'gulnara-dzhunusbekova', name: { local: 'Гульнара Джунусбекова', en: 'Gulnara Dzhunusbekova' }, role: { RU: 'Д. м. н., профессор', KZ: 'М. ғ. д., профессор', EN: 'Doctor of Medical Sciences, Professor' } },
  { id: 'nurmukhammed-nurbek', name: { local: 'Нұрмұхаммед Нұрбек', en: 'Nurmukhammed Nurbek' }, role: same('Head of Implementation') },
  { id: 'aizada-amankeldi', name: { local: 'Айзада Аманкелді', en: 'Aizada Amankeldi' }, role: same('Project Manager') },
  { id: 'aigerim-zheksembayeva', name: { local: 'Айгерим Жексембаева', en: 'Aigerim Zheksembayeva' }, role: { RU: 'Финансист', KZ: 'Қаржыгер', EN: 'Financier' } },
  { id: 'akbota-smail', name: { local: 'Ақбота Смаил', en: 'Akbota Smail' }, role: same('Graphic Designer') },
  { id: 'yerassyl-assyltay', name: { local: 'Ерасыл Асылтай', en: 'Yerassyl Assyltay' }, role: same('Front-End Developer') },
  { id: 'nurzhan-kongratbayev', name: { local: 'Нуржан Конгратбаев', en: 'Nurzhan Kongratbayev' }, role: same('Backend Developer') },
  { id: 'yergalym-serikzhan', name: { local: 'Ергалым Серикжан', en: 'Yergalym Serikzhan' }, role: same('Backend Developer') },
  { id: 'nurali-umirzak', name: { local: 'Нурали Умирзак', en: 'Nurali Umirzak' }, role: same('Mobile Developer') },
]

const photos = import.meta.glob<string>('../assets/team/*.jpg', { eager: true, import: 'default' })

export const team = members
  .filter((m) => !m.hidden)
  .map((m) => ({ ...m, photo: photos[`../assets/team/${m.id}.jpg`] }))
