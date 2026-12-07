// modules/safari/presentation/queries/list-laporan-sidak.query.ts
import { listAllLaporanSidakPublic } from '@/modules/safari/application/safari-operations'

export async function listAllLaporanSidak() {
  return listAllLaporanSidakPublic()
}
