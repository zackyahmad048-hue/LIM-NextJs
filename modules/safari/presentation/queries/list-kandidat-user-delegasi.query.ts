// modules/safari/presentation/queries/list-kandidat-user-delegasi.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { listKandidatUserDelegasi } from '@/modules/safari/application/delegasi-safari'

const repo = new PrismaDelegasiRepository()

export async function listKandidatUserDelegasiPage() {
  return listKandidatUserDelegasi(repo)
}
