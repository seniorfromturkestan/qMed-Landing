/**
 * Регуляторная готовность и интеграционный контур qMed AI.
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

export type IntegrationStatus = 'done' | 'inProgress' | 'planned'

export interface Integration {
  code: string
  status: IntegrationStatus
}

export const integrations: Integration[] = [
  { code: 'КДП', status: 'done' },
  { code: 'РПН', status: 'done' },
  { code: 'ЭРДБ', status: 'done' },
  { code: 'СУР', status: 'inProgress' },
  { code: 'ИСЛО', status: 'inProgress' },
  { code: 'Digital ID', status: 'inProgress' },
  { code: 'ЕГМИС', status: 'planned' },
  { code: 'БГ', status: 'planned' },
  { code: 'ДКПН', status: 'planned' },
  { code: 'ЭРСБ', status: 'planned' },
  { code: 'АПП', status: 'planned' },
  { code: 'Saqtandyrý', status: 'planned' },
  { code: 'Көмек 103', status: 'planned' },
  { code: 'ЛИС', status: 'planned' },
]
