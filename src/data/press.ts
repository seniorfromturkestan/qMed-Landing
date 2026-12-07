/**
 * Публикации СМИ о qMed AI (внешние ссылки).
 * Заголовки на трёх языках лежат в translations.ts → news.items (по id).
 */
import astanahub from '../assets/press/astanahub.webp'
import govkz from '../assets/press/govkz.webp'
import pharmnews from '../assets/press/pharmnews.webp'
import digitalbusiness from '../assets/press/digitalbusiness.webp'

export interface PressItem {
  id: number
  image: string
  source: string
  href: string
}

export const press: PressItem[] = [
  {
    id: 1,
    image: astanahub,
    source: 'Astana Hub',
    href: 'https://astanahub.com/ru/article/itogi-astana-smart-city-top-10-startapov-kotorye-uluchshaiut-zhizn-stolitsy',
  },
  {
    id: 2,
    image: govkz,
    source: 'Gov.kz',
    href: 'https://www.gov.kz/memleket/entities/mam/press/news/details/875063?lang=ru',
  },
  {
    id: 4,
    image: pharmnews,
    source: 'PHARM NEWS KZ',
    href: 'https://pharmnewskz.com/ru/article/nauka-vyhodit-na-rynok-v-almaty-predstavili-medicinskie-tehnologii-dlya-kommercializacii_26776',
  },
  {
    id: 5,
    image: digitalbusiness,
    source: 'Digital Business',
    href: 'https://digitalbusiness.kz/2025-12-17/kazahstanskie-startapi-stali-pobeditelyami-grand-finala-digital-startup-awards/',
  },
]
