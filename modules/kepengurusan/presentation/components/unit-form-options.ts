// modules/kepengurusan/presentation/components/unit-form-options.ts
import { PC_TANPA_INDUK_DIIZINKAN, type TingkatUnit } from '@/modules/kepengurusan/domain/unit-hierarchy.rules'

export interface UnitOptionSource {
  id: string
  namaUnit: string
  levelCode: string
  tingkat: TingkatUnit | null
}

export interface ParentOptions {
  options: UnitOptionSource[]
  allowNoParent: boolean
  parentRequired: boolean
}

// Pilihan induk mengikuti aturan hierarki ADR-018: PW hanya berinduk PP,
// PC hanya berinduk PW (kecuali kode PC.IX.1/PC.IX.2 yang boleh tanpa induk).
export function parentOptionsFor(
  units: UnitOptionSource[],
  tingkat: TingkatUnit,
  levelCode: string,
): ParentOptions {
  if (tingkat === 'PP') return { options: [], allowNoParent: true, parentRequired: false }
  if (tingkat === 'PW') {
    return {
      options: units.filter((u) => u.tingkat === 'PP'),
      allowNoParent: false,
      parentRequired: true,
    }
  }
  const allowNoParent = PC_TANPA_INDUK_DIIZINKAN.has(levelCode.trim())
  return {
    options: units.filter((u) => u.tingkat === 'PW'),
    allowNoParent,
    parentRequired: !allowNoParent,
  }
}
