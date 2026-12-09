import type { Role } from '@/generated/client'
import { findAkunByEmail } from '@/modules/fresh-start/application/akun-service'
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'

const ROLE_PENGELOLA = new Set<Role>(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI'])

export function bisaIsiPanitiaManaPun(role: Role): boolean {
  return ROLE_PENGELOLA.has(role)
}

// Update pengecekan di sisi server, bukan hanya UI. Role pengelola bebas memilih panitia;
// role lainnya hanya boleh memetakan ke panitia yang terdaftar pada akun (email)-nya.
export async function panitiaYangBolehDiisi(role: Role, email: string, panitiaSafariDaerahId: string, db: FreshDb = freshPrisma): Promise<boolean> {
  if (bisaIsiPanitiaManaPun(role)) return true
  const akun = await findAkunByEmail(email, db)
  return Boolean(akun?.panitiaSafariDaerahId && akun.panitiaSafariDaerahId === panitiaSafariDaerahId)
}
