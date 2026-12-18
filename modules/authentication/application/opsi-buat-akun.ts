// modules/authentication/application/opsi-buat-akun.ts
import { CREATABLE_ROLES } from '@/modules/authentication/domain/user.schema'
import { listUnitOptions, type OpsiUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'
import { perluUnit } from './create-user'

export type PeranFormBuatAkun = (typeof CREATABLE_ROLES)[number]

// Peran yang boleh dibuat lewat form "Buat Akun".
// PONDOK_INTERNAL tidak termasuk: model Unit tidak punya tingkat "pondok".
// DELEGASI_SAFARI_DAERAH dibuat di modul Safari karena sekaligus mengisi profil delegasi.
// PANITIA_SAFARI_DAERAH dibuat di sini, lalu ditautkan ke panitia di modul Safari.
export const PERAN_FORM_BUAT_AKUN = CREATABLE_ROLES.filter(
  (role) => role !== 'PONDOK_INTERNAL' && role !== 'DELEGASI_SAFARI_DAERAH',
)

export function bolehDibuatDariForm(role: string): boolean {
  return (PERAN_FORM_BUAT_AKUN as readonly string[]).includes(role)
}

// Peran → tingkat unit yang boleh dipilih (peran PW memakai unit tingkat PW, dst).
const TINGKAT_UNIT_PERAN: Partial<Record<PeranFormBuatAkun, string>> = { PW: 'PW', PC: 'PC' }

export type OpsiPeranBuatAkun = {
  value: PeranFormBuatAkun
  butuhUnit: boolean
  opsiUnit: OpsiUnit[]
}

/** Opsi form "Buat Akun": peran + unit yang sudah sesuai tingkat perannya. */
export async function listOpsiBuatAkun(): Promise<OpsiPeranBuatAkun[]> {
  const units = await listUnitOptions(new PrismaUnitRepository())
  return PERAN_FORM_BUAT_AKUN.map((role) => {
    const tingkat = TINGKAT_UNIT_PERAN[role]
    return {
      value: role,
      butuhUnit: perluUnit(role),
      opsiUnit: tingkat ? units.filter((u) => u.tingkat === tingkat) : [],
    }
  })
}
