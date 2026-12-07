// modules/wajib-khidmah/presentation/queries/list-laporan.query.ts
import { listLaporanByPenugasan as listLaporanByPenugasanApp } from '@/modules/wajib-khidmah/application/queries/list-laporan.query'

export async function listLaporanByPenugasan(
  penugasanId: string,
  periodeMinggu?: number,
  periodeTahun?: number
) {
  return listLaporanByPenugasanApp(penugasanId, periodeMinggu, periodeTahun)
}