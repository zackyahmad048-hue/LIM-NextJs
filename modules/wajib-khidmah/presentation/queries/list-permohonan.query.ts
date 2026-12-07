// modules/wajib-khidmah/presentation/queries/list-permohonan.query.ts
import { listPermohonanPending as listPermohonanPendingApp } from '@/modules/wajib-khidmah/application/queries/list-permohonan.query'

export function listPermohonanPending(limit = 50) {
  return listPermohonanPendingApp(limit)
}