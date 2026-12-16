// modules/safari/presentation/queries/get-laporan-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import { getLaporan } from '@/modules/safari/application/laporan-safari'
import type { JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'

const repo = new PrismaLaporanSafariRepository()

export async function getLaporanSafari(jenis: JenisLaporanSafari, id: string) {
  return getLaporan(repo, jenis, id)
}
