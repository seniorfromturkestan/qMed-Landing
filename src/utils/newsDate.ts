import type { Language } from '../locales/translations'

const months: Record<Language, string[]> = {
  RU: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  KZ: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  EN: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

/** Время Казахстана: UTC+5, без перехода на летнее время */
const KZ_OFFSET_MS = 5 * 60 * 60 * 1000

/**
 * Дата публикации на языке интерфейса по времени Казахстана.
 * На вход - ISO 8601 в UTC, например 2026-12-01T21:30:00Z -> «2 декабря 2026».
 */
export function formatNewsDate(iso: string, lang: Language): string {
  const ms = Date.parse(iso)
  if (Number.isNaN(ms)) return ''
  const d = new Date(ms + KZ_OFFSET_MS)
  const day = d.getUTCDate()
  const month = months[lang][d.getUTCMonth()]
  const year = d.getUTCFullYear()
  return lang === 'KZ' ? `${year} жылғы ${day} ${month}` : `${day} ${month} ${year}`
}
