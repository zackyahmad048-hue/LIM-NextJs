// modules/kepengurusan/domain/unit-hierarchy.rules.ts
// ADR-018 PR-3: aturan hierarki kepengurusan murni (tanpa Prisma/framework).

export type TingkatUnit = 'PP' | 'PW' | 'PC'

// Pengecualian per levelCode: PC tanpa induk PW (koreksi Owner, ADR-014 Addendum 1).
export const PC_TANPA_INDUK_DIIZINKAN = new Set(['PC.IX.1', 'PC.IX.2'])

export interface HierarchyUnitInput {
  id?: string
  levelCode: string
  tingkat: TingkatUnit
  parentId?: string | null
}

/**
 * Validasi satu unit terhadap induknya.
 * - `parentTingkat` undefined = tidak ada parentId; null = induk ada tetapi tingkatnya kosong.
 * - `ancestorIds` = rantai id dari induk ke atas (untuk deteksi siklus saat update).
 * Mengembalikan pesan error (Bahasa Indonesia) atau null bila lulus.
 */
export function validateUnitHierarchy(
  unit: HierarchyUnitInput,
  parentTingkat: TingkatUnit | null | undefined,
  ancestorIds: readonly string[] = [],
): string | null {
  const parentId = unit.parentId ?? null

  if (unit.id && parentId === unit.id) {
    return 'Unit tidak boleh menjadi induk dirinya sendiri'
  }
  if (unit.id && parentId && ancestorIds.includes(unit.id)) {
    return 'Hierarki unit membentuk siklus'
  }

  if (unit.tingkat === 'PP') {
    return parentId ? 'Unit PP tidak boleh memiliki induk' : null
  }

  if (unit.tingkat === 'PW') {
    if (!parentId) return 'Unit PW wajib memiliki induk PP'
    if (parentTingkat === null) return 'Tingkat induk unit belum terisi'
    if (parentTingkat !== 'PP') return 'Induk unit PW harus bertingkat PP'
    return null
  }

  // PC
  if (!parentId) {
    return PC_TANPA_INDUK_DIIZINKAN.has(unit.levelCode) ? null : 'Unit PC wajib memiliki induk PW'
  }
  if (parentTingkat === null) return 'Tingkat induk unit belum terisi'
  if (parentTingkat !== 'PW') return 'Induk unit PC harus bertingkat PW'
  return null
}
