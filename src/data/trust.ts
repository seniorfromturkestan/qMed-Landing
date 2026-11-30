/**
 * Регуляторная готовность qMed AI: сертификаты и свидетельства.
 * Источник: презентация «qMed AI — предложение для МЗ РК», ноябрь 2026, стр. 4.
 */
export interface TrustDocument {
  id: 'ib' | 'registry' | 'copyright'
  /** Номер документа */
  number: string
  /** Дата выдачи (как в документе) */
  date: string
  /** Ссылка на скан, если нужно показать документ */
  href?: string
}

export const trustDocuments: TrustDocument[] = [
  { id: 'ib', number: 'И/Ф-021', date: '23.06.2026' },
  { id: 'registry', number: 'KZ83VRL00060018', date: '18.09.2026' },
  { id: 'copyright', number: '78273', date: '09.09.2026' },
]
