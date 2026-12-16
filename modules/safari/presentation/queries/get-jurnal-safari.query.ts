// modules/safari/presentation/queries/get-jurnal-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { getJurnal } from '@/modules/safari/application/jurnal-safari'

const repo = new PrismaJurnalSafariRepository()

export async function getJurnalSafari(id: string) {
  return getJurnal(repo, id)
}
