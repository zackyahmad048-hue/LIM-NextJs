// modules/safari/presentation/queries/list-delegasi-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { listDelegasiSafari } from '@/modules/safari/application/delegasi-safari'

const repo = new PrismaDelegasiRepository()

export async function listDelegasiSafariPage(filter: {
  panitiaSafariDaerahId?: string
  status?: string
  page?: number
  limit?: number
}) {
  return listDelegasiSafari(repo, {
    panitiaSafariDaerahId: filter.panitiaSafariDaerahId,
    status: filter.status,
    page: filter.page ?? 1,
    limit: filter.limit ?? 50,
  })
}
