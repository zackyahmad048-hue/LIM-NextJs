import { describe, it, expect } from 'vitest'
import { createUnitSchema, updateUnitSchema } from './unit.schema'

const dasar = { namaUnit: 'PW Jawa Timur', levelCode: 'PW.I' }

describe('createUnitSchema.tingkat (ADR-018 PR-1)', () => {
  it('menerima unit dengan tingkat yang valid', () => {
    // Act
    const result = createUnitSchema.safeParse({ ...dasar, tingkat: 'PW' })

    // Assert
    expect(result.success).toBe(true)
  })

  it('menolak unit tanpa tingkat', () => {
    // Act
    const result = createUnitSchema.safeParse(dasar)

    // Assert
    expect(result.success).toBe(false)
  })

  it('menolak tingkat di luar PP/PW/PC', () => {
    // Act
    const result = createUnitSchema.safeParse({ ...dasar, tingkat: 'PAC' })

    // Assert
    expect(result.success).toBe(false)
  })

  it('update tetap boleh parsial tanpa tingkat', () => {
    // Act
    const result = updateUnitSchema.safeParse({ namaUnit: 'PW Jatim Baru' })

    // Assert
    expect(result.success).toBe(true)
  })
})
