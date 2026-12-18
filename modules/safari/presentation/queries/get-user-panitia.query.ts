// modules/safari/presentation/queries/get-user-panitia.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { PrismaPanitiaSafariDaerahRepository } from '@/modules/safari/infrastructure/prisma-panitia-safari-daerah.repository'

const delegasiRepo = new PrismaDelegasiRepository()
const panitiaRepo = new PrismaPanitiaSafariDaerahRepository()

/**
 * Panitia yang dipetakan ke akun user (UserPanitia), null bila akun tidak
 * dipetakan. RLS hanya mengizinkan akun membaca tautan miliknya sendiri.
 * `kodeIndeks` null bila baris committees tidak terlihat oleh akun ini (RLS).
 */
export async function getUserPanitia(userId: string): Promise<{ id: string; kodeIndeks: string | null; nama: string | null } | null> {
  const id = await delegasiRepo.findPanitiaIdByUserId(userId)
  if (!id) return null
  const panitia = await panitiaRepo.findById(id)
  return { id, kodeIndeks: panitia?.kodeIndeks ?? null, nama: panitia?.nama ?? null }
}
