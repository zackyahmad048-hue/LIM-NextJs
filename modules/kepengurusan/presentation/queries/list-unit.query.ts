// modules/kepengurusan/presentation/queries/list-unit.query.ts
import { listUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'

const repo = new PrismaUnitRepository()

export async function listUnits() {
  return listUnit(repo)
}

const URUTAN_TINGKAT: Record<string, number> = { PP: 0, PW: 1, PC: 2 }

/** Label unit untuk ditampilkan ke pengguna: "PW Jawa Timur". */
export function labelUnit(unit: { namaUnit: string; tingkat: string | null; levelCode: string }) {
  return `${unit.tingkat ?? unit.levelCode} ${unit.namaUnit}`
}

/** Unit siap pakai untuk form: label "PW Jawa Timur" + id unit, urut tingkat lalu nama. */
export async function listUnitOptions() {
  const units = await listUnit(repo)
  return units
    .map((u) => ({ id: u.id, label: labelUnit(u), tingkat: u.tingkat }))
    .sort(
      (a, b) =>
        (URUTAN_TINGKAT[a.tingkat ?? ''] ?? 9) - (URUTAN_TINGKAT[b.tingkat ?? ''] ?? 9) ||
        a.label.localeCompare(b.label, 'id')
    )
}
