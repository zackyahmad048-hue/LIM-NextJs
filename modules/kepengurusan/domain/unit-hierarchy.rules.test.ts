import { describe, it, expect } from 'vitest'
import { validateUnitHierarchy } from './unit-hierarchy.rules'

describe('validateUnitHierarchy (ADR-018 PR-3)', () => {
  it('PP tanpa induk lulus', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PP', tingkat: 'PP', parentId: null }, undefined),
    ).toBeNull()
  })

  it('PP dengan induk ditolak', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PP', tingkat: 'PP', parentId: 'u1' }, 'PW'),
    ).toBe('Unit PP tidak boleh memiliki induk')
  })

  it('PW berinduk PP lulus', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PW.I', tingkat: 'PW', parentId: 'u1' }, 'PP'),
    ).toBeNull()
  })

  it('PW tanpa induk ditolak', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PW.I', tingkat: 'PW', parentId: null }, undefined),
    ).toBe('Unit PW wajib memiliki induk PP')
  })

  it('PW berinduk PC ditolak', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PW.I', tingkat: 'PW', parentId: 'u1' }, 'PC'),
    ).toBe('Induk unit PW harus bertingkat PP')
  })

  it('PC berinduk PW lulus', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PC.I.1', tingkat: 'PC', parentId: 'u1' }, 'PW'),
    ).toBeNull()
  })

  it('PC tanpa induk ditolak, kecuali PC.IX.1 dan PC.IX.2', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PC.I.1', tingkat: 'PC', parentId: null }, undefined),
    ).toBe('Unit PC wajib memiliki induk PW')
    expect(
      validateUnitHierarchy({ levelCode: 'PC.IX.1', tingkat: 'PC', parentId: null }, undefined),
    ).toBeNull()
    expect(
      validateUnitHierarchy({ levelCode: 'PC.IX.2', tingkat: 'PC', parentId: null }, undefined),
    ).toBeNull()
  })

  it('PC.IX.1 dengan induk yang salah tingkat tetap ditolak', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PC.IX.1', tingkat: 'PC', parentId: 'u1' }, 'PP'),
    ).toBe('Induk unit PC harus bertingkat PW')
  })

  it('induk ada tetapi tingkatnya kosong ditolak', () => {
    expect(
      validateUnitHierarchy({ levelCode: 'PW.I', tingkat: 'PW', parentId: 'u1' }, null),
    ).toBe('Tingkat induk unit belum terisi')
  })

  it('self-parent ditolak', () => {
    expect(
      validateUnitHierarchy({ id: 'u1', levelCode: 'PW.I', tingkat: 'PW', parentId: 'u1' }, 'PP'),
    ).toBe('Unit tidak boleh menjadi induk dirinya sendiri')
  })

  it('siklus ditolak bila id sendiri ada di rantai leluhur', () => {
    expect(
      validateUnitHierarchy(
        { id: 'u1', levelCode: 'PC.I.1', tingkat: 'PC', parentId: 'u2' },
        'PW',
        ['u2', 'u1'],
      ),
    ).toBe('Hierarki unit membentuk siklus')
  })
})
