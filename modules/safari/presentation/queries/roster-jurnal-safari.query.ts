// modules/safari/presentation/queries/roster-jurnal-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { rosterJurnal } from '@/modules/safari/application/jurnal-safari'

const repo = new PrismaJurnalSafariRepository()

export async function rosterJurnalSafari(filter: {
  dari: Date
  sampai: Date
  panitiaSafariDaerahId?: string
  delegasiId?: string
}) {
  return rosterJurnal(repo, filter)
}
