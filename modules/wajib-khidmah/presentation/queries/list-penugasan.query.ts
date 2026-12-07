// modules/wajib-khidmah/presentation/queries/list-penugasan.query.ts
import { listPenugasan as listPenugasanApp } from '@/modules/wajib-khidmah/application/queries/list-penugasan.query'

export async function listPenugasan(filter?: { status?: string; guruBantuId?: string; lembagaId?: string }) {
  return listPenugasanApp(filter)
}