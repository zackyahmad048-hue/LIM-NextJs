import { describe, it, expect } from 'vitest'
import { createUnit, deleteUnit, updateUnit, listUnitOptions } from './unit'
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
    const pp = await createUnit(repo, { namaUnit: 'PP', levelCode: 'PP', tingkat: 'PP' }, { isOwner: true })
    const pw = await createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW', parentId: pp.id }, { isOwner: true })

    expect(store.get(pp.id)?.tingkat).toBe('PP')
    expect(store.get(pw.id)?.parentId).toBe(pp.id)
  })

  it('PW tanpa induk ditolak', async () => {
    const { repo } = fakeRepo()
    await expect(
      createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW' }, { isOwner: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('PC berinduk PW lulus; PC.IX.1 tanpa induk lulus; PC biasa tanpa induk ditolak', async () => {
    const { repo, store } = fakeRepo([
      row({ id: 'pp', levelCode: 'PP', tingkat: 'PP' }),
      row({ id: 'pw1', levelCode: 'PW.I', tingkat: 'PW', parentId: 'pp' }),
    ])
    const pc = await createUnit(repo, { namaUnit: 'PC Kediri', levelCode: 'PC.I.1', tingkat: 'PC', parentId: 'pw1' }, { isOwner: true })
    const ix = await createUnit(repo, { namaUnit: 'PC Lombok', levelCode: 'PC.IX.1', tingkat: 'PC' }, { isOwner: true })

    expect(store.get(pc.id)?.parentId).toBe('pw1')
    expect(store.get(ix.id)?.parentId).toBeNull()
    await expect(
      createUnit(repo, { namaUnit: 'PC X', levelCode: 'PC.I.2', tingkat: 'PC' }, { isOwner: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('induk tidak ditemukan ditolak NOT_FOUND', async () => {
    const { repo } = fakeRepo()
    await expect(
      createUnit(repo, { namaUnit: 'PW I', levelCode: 'PW.I', tingkat: 'PW', parentId: 'tidak-ada' }, { isOwner: true }),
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
      updateUnit(repo, 'pw1', { levelCode: 'PW.II' }, { isOwner: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('pw1')?.levelCode).toBe('PW.I')
  })

  it('non-PUSAT tidak boleh mengubah parentId, tetapi perubahan lain boleh', async () => {
    const { repo } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pc1', { parentId: 'pp' }, { isOwner: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })

    const updated = await updateUnit(repo, 'pc1', { namaUnit: 'PC Kediri Baru' }, { isOwner: false })
    expect(updated.namaUnit).toBe('PC Kediri Baru')
  })

  it('PUSAT boleh mengubah parentId selama hierarki tetap valid', async () => {
    const { repo, store } = fakeRepo([
      ...seedRows(),
      row({ id: 'pw2', levelCode: 'PW.II', tingkat: 'PW', parentId: 'pp' }),
    ])
    await updateUnit(repo, 'pc1', { parentId: 'pw2' }, { isOwner: true })
    expect(store.get('pc1')?.parentId).toBe('pw2')
  })

  it('update yang membentuk siklus ditolak', async () => {
    const { repo } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pp', { parentId: 'pw1' }, { isOwner: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR', message: 'Hierarki unit membentuk siklus' })
  })

  it('pembuatan unit oleh non-OWNER ditolak', async () => {
    const { repo, store } = fakeRepo(seedRows())
    await expect(
      createUnit(repo, { namaUnit: 'PW II', levelCode: 'PW.II', tingkat: 'PW', parentId: 'pp' }, { isOwner: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.size).toBe(3)
  })

  it('perubahan tingkat oleh non-OWNER ditolak', async () => {
    const { repo, store } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pc1', { tingkat: 'PW' }, { isOwner: false }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('pc1')?.tingkat).toBe('PC')
  })

  it('perubahan tingkat oleh OWNER yang membuat anak tidak valid ditolak', async () => {
    const { repo, store } = fakeRepo(seedRows())
    // pp (PP) punya anak pw1 (PW). Mengubah pp menjadi PC membuat pw1 tidak valid.
    await expect(
      updateUnit(repo, 'pp', { tingkat: 'PC' }, { isOwner: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    expect(store.get('pp')?.tingkat).toBe('PP')
  })

  it('update tingkat yang melanggar hierarki ditolak', async () => {
    const { repo } = fakeRepo(seedRows())
    await expect(
      updateUnit(repo, 'pc1', { tingkat: 'PW' }, { isOwner: true }),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })
})

describe('listUnitOptions (opsi form)', () => {
  it('label "tingkat nama" dan urutan mengikuti repository', async () => {
    const { repo } = fakeRepo([
      row({ id: 'pp', namaUnit: 'Pengurus Pusat', levelCode: 'PP', tingkat: 'PP' }),
      row({ id: 'pw', namaUnit: 'Jawa Timur', levelCode: 'PW.I', tingkat: 'PW' }),
      row({ id: 'pc', namaUnit: 'Kediri', levelCode: 'PC.I.1', tingkat: 'PC' }),
    ])

    const options = await listUnitOptions(repo)

    expect(options).toEqual([
      { id: 'pp', label: 'PP Pengurus Pusat', tingkat: 'PP' },
      { id: 'pw', label: 'PW Jawa Timur', tingkat: 'PW' },
      { id: 'pc', label: 'PC Kediri', tingkat: 'PC' },
    ])
  })

  it('unit tanpa tingkat memakai levelCode sebagai label', async () => {
    const { repo } = fakeRepo([
      row({ id: 'lama', namaUnit: 'Unit Lama', levelCode: 'PC.IX.1', tingkat: null }),
    ])

    const options = await listUnitOptions(repo)

    expect(options[0].label).toBe('PC.IX.1 Unit Lama')
  })
})

describe('deleteUnit hak OWNER (ADR-018)', () => {
  it('non-OWNER ditolak dengan FORBIDDEN dan unit tidak terhapus', async () => {
    const repoRow = row({ id: 'pp', levelCode: 'PP', tingkat: 'PP' })
    const { repo, store } = fakeRepo([repoRow])
    await expect(deleteUnit(repo, 'pp', { isOwner: false })).rejects.toMatchObject({
      code: 'FORBIDDEN',
      status: 403,
    })
    expect(store.has('pp')).toBe(true)
  })

  it('OWNER boleh menghapus unit', async () => {
    const repoRow = row({ id: 'pp', levelCode: 'PP', tingkat: 'PP' })
    const { repo, store } = fakeRepo([repoRow])
    await deleteUnit(repo, 'pp', { isOwner: true })
    expect(store.has('pp')).toBe(false)
  })
})
