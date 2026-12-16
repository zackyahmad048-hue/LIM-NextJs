// modules/safari/presentation/queries/list-jurnal-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { listJurnal } from '@/modules/safari/application/jurnal-safari'

const repo = new PrismaJurnalSafariRepository()

export async function listJurnalSafari(filter: {
  dari?: Date
  sampai?: Date
  delegasiId?: string
  page?: number
  limit?: number
}) {
  return listJurnal(repo, {
    dari: filter.dari,
    sampai: filter.sampai,
    delegasiId: filter.delegasiId,
    page: filter.page ?? 1,
    limit: filter.limit ?? 20,
  })
}
