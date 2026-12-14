import { describe, it, expect, vi } from 'vitest'
import { KODE_INDEKS } from './seed-panitia-safari-data'
import { topologicalSort, seedPanitiaSafari } from './seed-panitia-safari'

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

describe('seedPanitiaSafari', () => {
  it('idempoten: dua kali jalan tetap menghasilkan 130 entri unik', async () => {
    const store = new Map<string, { id: string; kodeIndeks: string; nama: string; tingkat: string; parentId: string | null }>()
    let seq = 0
    const db = {
      panitiaSafariDaerah: {
        upsert: vi.fn(async ({ where, update, create }: { where: { kodeIndeks: string }; update: { nama: string; tingkat: string }; create: { kodeIndeks: string; nama: string; tingkat: string } }) => {
          const existing = store.get(where.kodeIndeks)
          if (existing) {
            const next = { ...existing, ...update }
            store.set(where.kodeIndeks, next)
            return next
          }
          const row = { id: `id-${++seq}`, parentId: null, ...create }
          store.set(where.kodeIndeks, row)
          return row
        }),
        findUnique: vi.fn(async ({ where }: { where: { kodeIndeks: string }; select: { id: true } }) => {
          const row = store.get(where.kodeIndeks)
          return row ? { id: row.id } : null
        }),
        update: vi.fn(async ({ where, data }: { where: { kodeIndeks: string }; data: { parentId: string } }) => {
          const row = store.get(where.kodeIndeks)!
          const next = { ...row, ...data }
          store.set(where.kodeIndeks, next)
          return next
        }),
      },
    }

    const n1 = await seedPanitiaSafari(db)
    const n2 = await seedPanitiaSafari(db)

    expect(n1).toBe(130)
    expect(n2).toBe(130)
    expect(store.size).toBe(130)
    // parentId terisi untuk baris yang punya parentKode
    const withParent = KODE_INDEKS.filter((r) => r.parentKode).length
    const filled = [...store.values()].filter((r) => r.parentId !== null).length
    expect(filled).toBe(withParent)
  })
})
