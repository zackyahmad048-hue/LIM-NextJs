import type { Role } from '@/generated/client'
import { findAkunByEmail } from '@/modules/fresh-start/application/akun-service'

const ROLE_PENGELOLA = new Set<Role>(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI'])

export function bisaIsiPanitiaManaPun(role: Role): boolean {
  return ROLE_PENGELOLA.has(role)
}

// Update pengecekan di sisi server, bukan hanya UI. Role pengelola bebas memilih panitia;
// role lainnya hanya boleh memetakan ke panitia yang terdaftar pada akun (email)-nya.
export async function panitiaYangBolehDiisi(role: Role, email: string, panitiaSafariDaerahId: string): Promise<boolean> {
  if (bisaIsiPanitiaManaPun(role)) return true
  const akun = await findAkunByEmail(email)
  return Boolean(akun?.panitiaSafariDaerahId && akun.panitiaSafariDaerahId === panitiaSafariDaerahId)
}
