import { describe, it, expect, vi } from 'vitest'
import { KODE_INDEKS } from './seed-kepengurusan-data'
import { topologicalSort, seedKepengurusan } from './seed-kepengurusan'

describe('KODE_INDEKS (data acuan)', () => {
  it('berisi 130 entri', () => {
    expect(KODE_INDEKS).toHaveLength(130)
  })

  it('kodeIndeks unik', () => {
    const codes = KODE_INDEKS.map((r) => r.kodeIndeks)
    expect(new Set(codes).size).toBe(codes.length)
  })

  it('setiap parentKode menunjuk entri yang ada (atau kosong untuk root)', () => {
    const codes = new Set(KODE_INDEKS.map((r) => r.kodeIndeks))
    for (const row of KODE_INDEKS) {
      if (row.parentKode) expect(codes.has(row.parentKode)).toBe(true)
    }
  })
})

describe('topologicalSort', () => {
  it('menaruh parent sebelum anak', () => {
    const sorted = topologicalSort(KODE_INDEKS)
    const index = new Map(sorted.map((r, i) => [r.kodeIndeks, i]))
    for (const row of sorted) {
      if (row.parentKode) {
        expect(index.get(row.parentKode)).toBeLessThan(index.get(row.kodeIndeks)!)
      }
    }
  })
})

describe('seedKepengurusan (ADR-018 PR-2)', () => {
  it('121 unit + 9 bidang, idempoten: dua kali jalan tetap sama', async () => {
    type UnitRow = { id: string; levelCode: string; namaUnit: string; tingkat: string; parentId: string | null }
    type BidangRow = { kodeBidang: string; namaBidang: string; urutan: number }
    const unitStore = new Map<string, UnitRow>()
    const bidangStore = new Map<string, BidangRow>()
    let seq = 0
    const db = {
      unitOrganisasi: {
        upsert: vi.fn(async ({ where, update, create }: { where: { levelCode: string }; update: { namaUnit: string; tingkat: string }; create: { levelCode: string; namaUnit: string; tingkat: string } }) => {
          const existing = unitStore.get(where.levelCode)
          if (existing) {
            const next = { ...existing, ...update }
            unitStore.set(where.levelCode, next)
            return next
          }
          const row: UnitRow = { id: `id-${++seq}`, parentId: null, ...create }
          unitStore.set(where.levelCode, row)
          return row
        }),
        findUnique: vi.fn(async ({ where }: { where: { levelCode: string }; select: { id: true } }) => {
          const row = unitStore.get(where.levelCode)
          return row ? { id: row.id } : null
        }),
        update: vi.fn(async ({ where, data }: { where: { levelCode: string }; data: { parentId: string } }) => {
          const row = unitStore.get(where.levelCode)!
          const next = { ...row, ...data }
          unitStore.set(where.levelCode, next)
          return next
        }),
      },
      bidang: {
        upsert: vi.fn(async ({ where, update, create }: { where: { kodeBidang: string }; update: { namaBidang: string; urutan: number }; create: { kodeBidang: string; namaBidang: string; urutan: number } }) => {
          const existing = bidangStore.get(where.kodeBidang)
          if (existing) {
            const next = { ...existing, ...update }
            bidangStore.set(where.kodeBidang, next)
            return next
          }
          bidangStore.set(where.kodeBidang, { ...create })
          return create
        }),
      },
    }

    const first = await seedKepengurusan(db)
    const second = await seedKepengurusan(db)

    expect(first).toEqual({ unitCount: 121, bidangCount: 9 })
    expect(second).toEqual({ unitCount: 121, bidangCount: 9 })
    expect(unitStore.size).toBe(121)
    expect(bidangStore.size).toBe(9)
    // Bidang hanya kode BIDANG_PP, terurut I..IX
    expect([...bidangStore.values()].map((b) => b.urutan)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    // parentId terisi untuk unit yang punya parentKode
    const unitRows = KODE_INDEKS.filter((r) => r.tingkat !== 'BIDANG_PP')
    const withParent = unitRows.filter((r) => r.parentKode).length
    const filled = [...unitStore.values()].filter((r) => r.parentId !== null).length
    expect(filled).toBe(withParent)
    // tingkat terisi dari data acuan
    for (const row of unitRows) {
      expect(unitStore.get(row.kodeIndeks)?.tingkat).toBe(row.tingkat)
    }
  })
})
