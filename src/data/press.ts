/**
 * Публикации СМИ о qMed AI (внешние ссылки).
 * Заголовки на трёх языках лежат в translations.ts → news.items (по id).
 */
export interface PressItem {
  id: number
  image: string
  source: string
  href: string
}

export const press: PressItem[] = [
  {
    id: 1,
    image: 'https://cdn.astanahub.com/media/photo_2024-11-21_09-48-02.jpg',
    source: 'Astana Hub',
    href: 'https://astanahub.com/ru/article/itogi-astana-smart-city-top-10-startapov-kotorye-uluchshaiut-zhizn-stolitsy',
  },
  {
    id: 2,
    image: 'https://www.gov.kz/uploads/2024/10/31/b1d2977bf3e59f66af9e580bfb82afc2_1280x720.jpg',
    source: 'Gov.kz',
    href: 'https://www.gov.kz/memleket/entities/mam/press/news/details/875063?lang=ru',
  },
  {
    id: 4,
    image: 'https://pharmnewskz.com/upload/userfiles/images/%D0%A8%D0%BA%D0%BE%D0%BB%D0%B0%20%D1%84%D0%B0%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D0%B8.jpg',
    source: 'PHARM NEWS KZ',
    href: 'https://pharmnewskz.com/ru/article/nauka-vyhodit-na-rynok-v-almaty-predstavili-medicinskie-tehnologii-dlya-kommercializacii_26776',
  },
  {
    id: 5,
    image: 'https://digitalbusiness.kz/wp-content/uploads/2025/12/pobediteli4.jpg',
    source: 'Digital Business',
    href: 'https://digitalbusiness.kz/2025-12-17/kazahstanskie-startapi-stali-pobeditelyami-grand-finala-digital-startup-awards/',
  },
]
