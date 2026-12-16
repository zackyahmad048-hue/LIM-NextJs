// modules/safari/presentation/queries/get-user-panitia.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'

const repo = new PrismaDelegasiRepository()

/**
 * ID panitia yang dipetakan ke akun user (UserPanitia), null bila akun tidak
 * dipetakan. RLS hanya mengizinkan akun membaca tautan miliknya sendiri.
 */
export async function getUserPanitiaId(userId: string): Promise<string | null> {
  return repo.findPanitiaIdByUserId(userId)
}
