import { describe, it, expect } from 'vitest'
import { createUnit, updateUnit } from './unit'
import type { UnitRepository } from '@/modules/kepengurusan/domain/unit.repository'
import type { UnitOrganisasi } from '@/generated/client'

type Row = {
  id: string
  namaUnit: string
  levelCode: string
  tingkat: 'PP' | 'PW' | 'PC' | null
  wilayah: string | null
  deskripsi: string | null
  parentId: string | null
  createdAt: Date
  updatedAt: Date
}

function fakeRepo(seed: Row[] = []) {
  const store = new Map(seed.map((r) => [r.id, r]))
  let seq = seed.length
  const repo: UnitRepository = {
    create: async (data) => {
      const row: Row = {
        id: `u${++seq}`,
        namaUnit: data.namaUnit,
        levelCode: data.levelCode,
        tingkat: data.tingkat ?? null,
        wilayah: data.wilayah ?? null,
        deskripsi: data.deskripsi ?? null,
        parentId: data.parentId ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      store.set(row.id, row)
      return row as unknown as UnitOrganisasi
    },
    list: async () => [...store.values()] as unknown as UnitOrganisasi[],
    findById: async (id) => (store.get(id) ?? null) as unknown as UnitOrganisasi | null,
    update: async (id, data) => {
      const row = store.get(id)!
      const next: Row = {
        ...row,
        ...(data.namaUnit !== undefined ? { namaUnit: data.namaUnit } : {}),
        ...(data.levelCode !== undefined ? { levelCode: data.levelCode } : {}),
        ...(data.tingkat !== undefined ? { tingkat: data.tingkat } : {}),
        ...(data.wilayah !== undefined ? { wilayah: data.wilayah } : {}),
        ...(data.deskripsi !== undefined ? { deskripsi: data.deskripsi } : {}),
        ...(data.parentId !== undefined ? { parentId: data.parentId } : {}),
        updatedAt: new Date(),
      }
      store.set(id, next)
      return next as unknown as UnitOrganisasi
    },
    remove: async (id) => {
      store.delete(id)
      return { id }
    },
  }
  return { repo, store }
}

function row(partial: Partial<Row> & { id: string; levelCode: string; tingkat: Row['tingkat'] }): Row {
  return {
    namaUnit: partial.levelCode,
    wilayah: null,
    deskripsi: null,
    parentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...partial,
  }
}

describe('createUnit hierarki (ADR-018 PR-3)', () => {
  it('PP tanpa induk dan PW berinduk PP lulus', async () => {
    const { repo, store } = fakeRepo()
    const pp = await createUnit(repo, { namaUnit: 'PP', levelCode: 'PP', tingkat: 'PP' })
    const pw = await createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW', parentId: pp.id })

    expect(store.get(pp.id)?.tingkat).toBe('PP')
    expect(store.get(pw.id)?.parentId).toBe(pp.id)
  })

  it('PW tanpa induk ditolak', async () => {
    const { repo } = fakeRepo()
    await expect(
      createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW' }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('PC berinduk PW lulus; PC.IX.1 tanpa induk lulus; PC biasa tanpa induk ditolak', async () => {
    const { repo, store } = fakeRepo([
      row({ id: 'pp', levelCode: 'PP', tingkat: 'PP' }),
      row({ id: 'pw1', levelCode: 'PW.I', tingkat: 'PW', parentId: 'pp' }),
    ])
    const pc = await createUnit(repo, { namaUnit: 'PC Kediri', levelCode: 'PC.I.1', tingkat: 'PC', parentId: 'pw1' })
    const ix = await createUnit(repo, { namaUnit: 'PC Lombok', levelCode: 'PC.IX.1', tingkat: 'PC' })

    expect(store.get(pc.id)?.parentId).toBe('pw1')
    expect(store.get(ix.id)?.parentId).toBeNull()
    await expect(
      createUnit(repo, { namaUnit: 'PC X', levelCode: 'PC.I.2', tingkat: 'PC' }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('induk tidak ditemukan ditolak NOT_FOUND', async () => {
    const { repo } = fakeRepo()
    await expect(
      createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW', parentId: 'tidak-ada' }),
    ).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('updateUnit hierarki + hak PUSAT (ADR-018 PR-3)', () => {
  const seedRows = () => [
    row({ id: 'pp', levelCode: 'PP', tingkat: 'PP' }),
    row({ id: 'pw1', levelCode: 'PW.I', tingkat: 'PW', parentId: 'pp' }),
    row({ id: 'pc1', levelCode: 'PC.I.1', tingkat: 'PC', parentId: 'pw1' }),
  ]

  it('non-PUSAT tidak boleh mengubah levelCode', async () => {
    const { repo, store } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pw1', { levelCode: 'PW.II' }, { isPusat: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('pw1')?.levelCode).toBe('PW.I')
  })

  it('non-PUSAT tidak boleh mengubah parentId, tetapi perubahan lain boleh', async () => {
    const { repo, store } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pc1', { parentId: 'pp' }, { isPusat: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })

    const updated = await updateUnit(repo, 'pc1', { namaUnit: 'PC Kediri Baru' }, { isPusat: false })
    expect(updated.namaUnit).toBe('PC Kediri Baru')
  })

  it('PUSAT boleh mengubah parentId selama hierarki tetap valid', async () => {
    const { repo, store } = fakeRepo([
      ...seedRows(),
      row({ id: 'pw2', levelCode: 'PW.II', tingkat: 'PW', parentId: 'pp' }),
    ])
    await updateUnit(repo, 'pc1', { parentId: 'pw2' }, { isPusat: true })
    expect(store.get('pc1')?.parentId).toBe('pw2')
  })

  it('update yang membentuk siklus ditolak', async () => {
    const { repo } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pp', { parentId: 'pw1' }, { isPusat: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR', message: 'Hierarki unit membentuk siklus' })
  })

  it('update tingkat yang melanggar hierarki ditolak', async () => {
    const { repo } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pc1', { tingkat: 'PW' }, { isPusat: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })
})
