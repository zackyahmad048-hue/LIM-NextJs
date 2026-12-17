// modules/safari/presentation/queries/list-laporan-sidak.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { listLaporanSidak, type SafariActor } from '@/modules/safari/application/safari-operations'

export async function listLaporanSidakPage(actor: SafariActor) {
  return listLaporanSidak({ page: 1, limit: 100 }, actor)
}
