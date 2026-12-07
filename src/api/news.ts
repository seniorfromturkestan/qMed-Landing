/**
 * Клиент публичного API новостей (бэкенд qMed).
 * Методы открытые: токен и заголовок Authorization не отправляются.
 * Запросы идут на свой же домен по адресу /api/public/*, а до бэкенда их доводит прокси:
 * в разработке - Vite (vite.config.ts), на продакшене - правило в public/_redirects.
 */
import type { Language } from '../locales/translations'

const API_PREFIX = '/api'

/** Язык сайта -> параметр lang бэкенда (единственное место соответствия) */
const API_LANG: Record<Language, string> = { RU: 'ru', KZ: 'kz', EN: 'en' }

/** Новость в списке. Тексты и обложка приходят уже на запрошенном языке */
export interface NewsListItem {
  id: number
  slug: string
  title: string
  excerpt: string
  cover_image_url: string | null
  /** ISO 8601, UTC */
  published_at: string
}

/** Новость целиком: content - markdown */
export interface NewsArticle extends NewsListItem {
  content: string
}

export interface NewsPage {
  data: NewsListItem[]
  limit: number
  offset: number
  total: number
}

/** Ответ бэкенда с кодом не 2xx */
export class ApiError extends Error {
  status: number

  constructor(status: number) {
    super(`API ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}

async function get<T>(path: string, params: Record<string, string | number>, signal?: AbortSignal): Promise<T> {
  const query = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]))
  const res = await fetch(`${API_PREFIX}${path}?${query}`, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new ApiError(res.status)
  return res.json() as Promise<T>
}

/** Список новостей, новые сверху */
export function fetchNews(lang: Language, limit: number, offset = 0, signal?: AbortSignal): Promise<NewsPage> {
  return get<NewsPage>('/public/news', { lang: API_LANG[lang], limit, offset }, signal)
}

/** Новость по slug. Нет такой новости - ApiError со статусом 404 */
export function fetchNewsArticle(slug: string, lang: Language, signal?: AbortSignal): Promise<NewsArticle> {
  return get<NewsArticle>(`/public/news/${encodeURIComponent(slug)}`, { lang: API_LANG[lang] }, signal)
}

/** Запрос отменён (смена языка или уход со страницы) - это не ошибка для пользователя */
export function isAbort(e: unknown): boolean {
  return e instanceof DOMException && e.name === 'AbortError'
}
