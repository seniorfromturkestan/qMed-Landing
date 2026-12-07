/**
 * Регуляторная готовность qMed AI: сертификаты и свидетельства.
 * Источник: презентация «qMed AI - предложение для МЗ РК», ноябрь 2026, стр. 4.
 * Реестр КТП: выписка e-Ondiris от 23.11.2026.
 */
export type TrustDocumentId = 'ib' | 'registry' | 'copyright' | 'ktp' | 'aifc' | 'astanaHub'

export interface TrustDocument {
  id: TrustDocumentId
  /** Номер документа. Если его нет, показывается «В реестре с <дата>» */
  number?: string
  /** Дата выдачи или окончания срока (как в документе) */
  date: string
  /** Формат вывода даты/мета-строки */
  dateKind?: 'issued' | 'since' | 'validUntil'
  /** Имя PNG-файла в src/assets/ для просмотра документа */
  asset?: string
  /** Подставленный URL изображения из src/assets/, если файл существует */
  image?: string
  /** Внешняя ссылка на документ, если нужна */
  href?: string
}

const pngAssets = import.meta.glob<string>('../assets/*.png', { eager: true, import: 'default' })
const resolveAsset = (filename?: string) => (filename ? pngAssets[`../assets/${filename}`] : undefined)

const rawDocuments: Omit<TrustDocument, 'image'>[] = [
  { id: 'ib', number: 'И/Ф-021', date: '23.06.2026', asset: 'ib-certificate.png' },
  { id: 'registry', number: 'KZ83VRL00060018', date: '18.09.2026', asset: 'trusted-digital-object.png' },
  { id: 'copyright', number: '78273', date: '09.09.2026', asset: 'copyright-certificate.png' },
  { id: 'ktp', date: '23.10.2026', dateKind: 'since', asset: 'ktp-certificate.png' },
  { id: 'aifc', number: '260640901891', date: '25.06.2026', asset: 'aifc-certificate.png' },
  { id: 'astanaHub', number: '675', date: '31.12.2028', dateKind: 'validUntil', asset: 'astana-hub-certificate.png' },
]

export const trustDocuments: TrustDocument[] = rawDocuments.map((doc) => ({
  ...doc,
  image: resolveAsset(doc.asset),
}))
