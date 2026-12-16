// modules/safari/presentation/queries/list-laporan-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import { listLaporan } from '@/modules/safari/application/laporan-safari'
import type { LaporanSafariStatus, JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'

const repo = new PrismaLaporanSafariRepository()

export async function listLaporanSafari(
  jenis: JenisLaporanSafari,
  filter: { periode?: string; panitiaSafariDaerahId?: string; status?: LaporanSafariStatus; page?: number; limit?: number },
) {
  return listLaporan(repo, jenis, {
    periode: filter.periode,
    panitiaSafariDaerahId: filter.panitiaSafariDaerahId,
    status: filter.status,
    page: filter.page ?? 1,
    limit: filter.limit ?? 20,
  })
}
