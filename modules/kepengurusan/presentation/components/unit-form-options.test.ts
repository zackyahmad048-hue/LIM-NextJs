import { describe, it, expect } from 'vitest'
import { parentOptionsFor, type UnitOptionSource } from './unit-form-options'

const units: UnitOptionSource[] = [
  { id: 'pp', namaUnit: 'Pengurus Pusat', levelCode: 'PP', tingkat: 'PP' },
  { id: 'pw1', namaUnit: 'Jawa Timur', levelCode: 'PW.I', tingkat: 'PW' },
  { id: 'pw2', namaUnit: 'Jawa Tengah', levelCode: 'PW.II', tingkat: 'PW' },
  { id: 'pc1', namaUnit: 'Kediri', levelCode: 'PC.I.1', tingkat: 'PC' },
  { id: 'pcx', namaUnit: 'Lombok', levelCode: 'PC.IX.1', tingkat: 'PC' },
  { id: 'null-tingkat', namaUnit: 'Legacy', levelCode: 'LEGACY', tingkat: null },
]

describe('parentOptionsFor (ADR-018 PR-5)', () => {
  it('PP tidak punya pilihan induk dan tidak wajib', () => {
    const r = parentOptionsFor(units, 'PP', 'PP')
    expect(r.options).toEqual([])
    expect(r.parentRequired).toBe(false)
  })

  it('PW hanya ditawari unit PP sebagai induk', () => {
    const r = parentOptionsFor(units, 'PW', 'PW.III')
    expect(r.options.map((o) => o.id)).toEqual(['pp'])
    expect(r.parentRequired).toBe(true)
  })

  it('PC hanya ditawari unit PW sebagai induk', () => {
    const r = parentOptionsFor(units, 'PC', 'PC.I.2')
    expect(r.options.map((o) => o.id)).toEqual(['pw1', 'pw2'])
    expect(r.parentRequired).toBe(true)
    expect(r.allowNoParent).toBe(false)
  })

  it('PC.IX.1 dan PC.IX.2 boleh tanpa induk', () => {
    expect(parentOptionsFor(units, 'PC', 'PC.IX.1').allowNoParent).toBe(true)
    expect(parentOptionsFor(units, 'PC', 'PC.IX.2').allowNoParent).toBe(true)
    expect(parentOptionsFor(units, 'PC', 'PC.IX.1').parentRequired).toBe(false)
  })

  it('unit tingkat-null tidak pernah ditawarkan sebagai induk', () => {
    for (const t of ['PP', 'PW', 'PC'] as const) {
      expect(parentOptionsFor(units, t, 'PC.I.1').options.map((o) => o.id)).not.toContain('null-tingkat')
    }
  })
})
