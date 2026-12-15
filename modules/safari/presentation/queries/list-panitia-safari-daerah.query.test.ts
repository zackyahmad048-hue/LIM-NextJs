import { describe, it, expect } from 'vitest'
import {
  availableUnitOptions,
  filterPanitiaRows,
  visibleUnitIds,
  type PanitiaListRow,
} from './list-panitia-safari-daerah.query'

const units = [
  { id: 'pp', parentId: null },
  { id: 'pw1', parentId: 'pp' },
  { id: 'pc1', parentId: 'pw1' },
  { id: 'pc2', parentId: 'pw1' },
  { id: 'pw2', parentId: 'pp' },
  { id: 'pc9', parentId: 'pw2' },
]

describe('visibleUnitIds (ADR-018 PR-5)', () => {
  it('pengurus PC hanya melihat unitnya sendiri', () => {
    expect([...visibleUnitIds(units, 'pc1')]).toEqual(['pc1'])
  })

  it('pengurus PW melihat dirinya dan semua keturunan', () => {
    expect([...visibleUnitIds(units, 'pw1')].sort()).toEqual(['pc1', 'pc2', 'pw1'])
  })

  it('pengurus PP melihat semua unit', () => {
    expect(visibleUnitIds(units, 'pp').size).toBe(units.length)
  })

  it('tanpa unit aktor tidak ada yang terlihat', () => {
    expect(visibleUnitIds(units, null).size).toBe(0)
  })
})

describe('availableUnitOptions (ADR-018 PR-5)', () => {
  const unitNodes = [
    { id: 'pp', namaUnit: 'Pusat', levelCode: 'PP' },
    { id: 'pc1', namaUnit: 'Kediri', levelCode: 'PC.I.1' },
    { id: 'pc2', namaUnit: 'Nganjuk', levelCode: 'PC.I.2' },
    { id: 'pc3', namaUnit: 'Blitar', levelCode: 'PC.I.3' },
  ]
  const occupied = [
    row({ id: 'a', unitId: 'pc1' }),
    row({ id: 'b', unitId: 'pc2', deletedAt: new Date() }),
  ]

  it('pengelola mendapat unit yang belum punya panitia aktif (termasuk yang soft-delete)', () => {
    const opts = availableUnitOptions(unitNodes, occupied, { isPanitiaManager: true, actorUnitId: null })
    expect(opts.map((o) => o.id)).toEqual(['pp', 'pc2', 'pc3'])
  })

  it('pengurus hanya mendapat unitnya sendiri dan hanya bila belum ada panitia aktif', () => {
    const opts = availableUnitOptions(unitNodes, occupied, { isPanitiaManager: false, actorUnitId: 'pc3' })
    expect(opts.map((o) => o.id)).toEqual(['pc3'])
    const none = availableUnitOptions(unitNodes, occupied, { isPanitiaManager: false, actorUnitId: 'pc1' })
    expect(none).toEqual([])
  })
})

function row(partial: Partial<PanitiaListRow> & { id: string }): PanitiaListRow {
  const deletedAt = partial.deletedAt ?? null
  return {
    id: partial.id,
    kodeIndeks: partial.kodeIndeks ?? 'PC.I.1',
    nama: partial.nama ?? 'Panitia',
    tingkat: partial.tingkat ?? 'PC',
    parentId: partial.parentId ?? null,
    unitId: partial.unitId ?? 'pc1',
    unitName: partial.unitName ?? 'Kediri',
    createdAt: partial.createdAt ?? new Date(),
    updatedAt: partial.updatedAt ?? new Date(),
    deletedAt,
    status: partial.status ?? (deletedAt ? 'nonaktif' : 'aktif'),
  }
}

describe('filterPanitiaRows (ADR-018 PR-5)', () => {
  const rows = [
    row({ id: 'a', kodeIndeks: 'PC.I.1', nama: 'Panitia Kediri' }),
    row({ id: 'b', kodeIndeks: 'PC.I.2', nama: 'Panitia Nganjuk', deletedAt: new Date() }),
    row({ id: 'c', kodeIndeks: 'PW.I', nama: 'Panitia Jatim', tingkat: 'PW', unitId: 'pw1' }),
  ]

  it('pencarian cocok dengan kode dan nama (tidak peka huruf)', () => {
    expect(filterPanitiaRows(rows, { q: 'kediri' }).map((r) => r.id)).toEqual(['a'])
    expect(filterPanitiaRows(rows, { q: 'pc.i.2' }).map((r) => r.id)).toEqual(['b'])
  })

  it('filter tingkat', () => {
    expect(filterPanitiaRows(rows, { tingkat: 'PW' }).map((r) => r.id)).toEqual(['c'])
  })

  it('filter status aktif/nonaktif/semua', () => {
    expect(filterPanitiaRows(rows, { status: 'aktif' }).map((r) => r.id)).toEqual(['a', 'c'])
    expect(filterPanitiaRows(rows, { status: 'nonaktif' }).map((r) => r.id)).toEqual(['b'])
    expect(filterPanitiaRows(rows, { status: 'semua' }).map((r) => r.id)).toEqual(['a', 'b', 'c'])
  })
})
