import { describe, it, expect } from 'vitest'
import {
  createPanitiaSafariDaerah,
  updatePanitiaSafariDaerah,
  restorePanitiaSafariDaerah,
  deactivatePanitiaSafariDaerah,
  type PanitiaActor,
} from './panitia-safari-daerah'
import type {
  PanitiaAuditDraft,
  PanitiaSafariDaerahRecord,
  PanitiaSafariDaerahRepository,
} from '@/modules/safari/domain/panitia-safari-daerah.repository'

const PUSAT: PanitiaActor = { userId: 'pusat-1', isPanitiaManager: true }
const PENGURUS_PC1: PanitiaActor = { userId: 'user-pc1', isPanitiaManager: false }
const PENGURUS_LAIN: PanitiaActor = { userId: 'user-pc2', isPanitiaManager: false }

function panitia(partial: Partial<PanitiaSafariDaerahRecord> & { id: string; kodeIndeks: string; unitId: string }): PanitiaSafariDaerahRecord {
  return {
    nama: 'Panitia',
    tingkat: 'PC',
    parentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    ...partial,
  }
}

function fakeRepo(opts: {
  units?: Record<string, 'PP' | 'PW' | 'PC' | null>
  activeUnits?: Record<string, string[]>
  panitia?: PanitiaSafariDaerahRecord[]
} = {}) {
  const units = opts.units ?? { 'unit-pc1': 'PC', 'unit-pc2': 'PC', 'unit-pp': 'PP' }
  const activeUnits = opts.activeUnits ?? { 'user-pc1': ['unit-pc1'], 'user-pc2': ['unit-pc2'] }
  const store = new Map((opts.panitia ?? []).map((p) => [p.id, { ...p }]))
  const audits: Array<{ action: string; entityId: string }> = []
  let seq = store.size

  const repo: PanitiaSafariDaerahRepository = {
    findMany: async () => [...store.values()].filter((p) => !p.deletedAt),
    findManyAll: async () => [...store.values()],
    findById: async (id) => store.get(id) ?? null,
    findByKodeIndeks: async (kode) => [...store.values()].find((p) => p.kodeIndeks === kode) ?? null,
    findByUnitId: async (unitId) => [...store.values()].find((p) => p.unitId === unitId) ?? null,
    findUnitById: async (unitId) =>
      unitId in units ? { id: unitId, tingkat: units[unitId] } : null,
    findUnitIdsByUserId: async (userId) => activeUnits[userId] ?? [],
    create: async (data) => {
      const row: PanitiaSafariDaerahRecord = {
        id: `p${++seq}`,
        parentId: null,
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...data,
      }
      store.set(row.id, row)
      return row
    },
    update: async (id, data) => {
      const row = { ...store.get(id)!, ...data, updatedAt: new Date() }
      store.set(id, row)
      return row
    },
    restore: async (id) => {
      const row = { ...store.get(id)!, deletedAt: null, updatedAt: new Date() }
      store.set(id, row)
      return row
    },
    deactivate: async (id) => {
      const row = { ...store.get(id)!, deletedAt: new Date(), updatedAt: new Date() }
      store.set(id, row)
      return row
    },
    recordAudit: async (audit: PanitiaAuditDraft & { entityId: string }) => {
      audits.push({ action: audit.action, entityId: audit.entityId })
    },
  }
  return { repo, store, audits }
}

describe('createPanitiaSafariDaerah (ADR-018 PR-3)', () => {
  it('PUSAT boleh membuat untuk unit mana pun', async () => {
    const { repo, store } = fakeRepo()
    const created = await createPanitiaSafariDaerah(repo, PUSAT, {
      nama: 'Panitia Kediri',
      kodeIndeks: 'PC.I.40',
      unitId: 'unit-pc1',
    })
    expect(created.tingkat).toBe('PC')
    expect(store.size).toBe(1)
  })

  it('pengurus unit itu sendiri boleh membuat', async () => {
    const { repo } = fakeRepo()
    const created = await createPanitiaSafariDaerah(repo, PENGURUS_PC1, {
      nama: 'Panitia Kediri',
      kodeIndeks: 'PC.I.40',
      unitId: 'unit-pc1',
    })
    expect(created.unitId).toBe('unit-pc1')
  })

  it('pengurus unit lain ditolak dan dicatat ACCESS_DENIED', async () => {
    const { repo, store, audits } = fakeRepo()
    await expect(
      createPanitiaSafariDaerah(repo, PENGURUS_LAIN, {
        nama: 'Panitia Kediri',
        kodeIndeks: 'PC.I.40',
        unitId: 'unit-pc1',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.size).toBe(0)
    expect(audits).toContainEqual({ action: 'ACCESS_DENIED', entityId: 'unit-pc1' })
  })

  it('pengguna tanpa akun organisasi ditolak meski role-nya pengurus', async () => {
    const { repo } = fakeRepo({ activeUnits: {} })
    await expect(
      createPanitiaSafariDaerah(repo, PENGURUS_PC1, {
        nama: 'Panitia Kediri',
        kodeIndeks: 'PC.I.40',
        unitId: 'unit-pc1',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('kode indeks yang sudah dipakai panitia lain ditolak CONFLICT', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc2' })],
    })
    await expect(
      createPanitiaSafariDaerah(repo, PUSAT, {
        nama: 'Panitia Kediri',
        kodeIndeks: 'PC.I.40',
        unitId: 'unit-pc1',
      }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('unit yang sudah punya panitia aktif ditolak CONFLICT', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    await expect(
      createPanitiaSafariDaerah(repo, PENGURUS_PC1, {
        nama: 'Panitia Lain',
        kodeIndeks: 'PC.I.41',
        unitId: 'unit-pc1',
      }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('unit yang panitianya soft-delete dipulihkan, bukan dibuat baru', async () => {
    const { repo, store } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', nama: 'Lama', deletedAt: new Date() })],
    })
    const result = await createPanitiaSafariDaerah(repo, PENGURUS_PC1, {
      nama: 'Panitia Baru',
      kodeIndeks: 'PC.I.40',
      unitId: 'unit-pc1',
    })
    expect(result.id).toBe('p1')
    expect(store.size).toBe(1)
    expect(store.get('p1')?.deletedAt).toBeNull()
    expect(store.get('p1')?.nama).toBe('Panitia Baru')
  })

  it('jalur pulihkan: kode berbeda oleh non-pengelola ditolak FORBIDDEN dan dicatat', async () => {
    const { repo, store, audits } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', nama: 'Lama', deletedAt: new Date() })],
    })
    await expect(
      createPanitiaSafariDaerah(repo, PENGURUS_PC1, {
        nama: 'Panitia Baru',
        kodeIndeks: 'PC.I.99',
        unitId: 'unit-pc1',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('p1')?.deletedAt).not.toBeNull()
    expect(audits).toContainEqual({ action: 'ACCESS_DENIED', entityId: 'p1' })
  })

  it('jalur pulihkan: kode berbeda oleh pengelola boleh', async () => {
    const { repo, store } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', nama: 'Lama', deletedAt: new Date() })],
    })
    const result = await createPanitiaSafariDaerah(repo, PUSAT, {
      nama: 'Panitia Baru',
      kodeIndeks: 'PC.I.99',
      unitId: 'unit-pc1',
    })
    expect(result.id).toBe('p1')
    expect(store.get('p1')?.kodeIndeks).toBe('PC.I.99')
    expect(store.get('p1')?.deletedAt).toBeNull()
  })

  it('unit tidak ditemukan ditolak NOT_FOUND (oleh PUSAT)', async () => {
    const { repo } = fakeRepo()
    await expect(
      createPanitiaSafariDaerah(repo, PUSAT, {
        nama: 'Panitia X',
        kodeIndeks: 'PC.X.1',
        unitId: 'unit-tidak-ada',
      }),
    ).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('updatePanitiaSafariDaerah (ADR-018 PR-3)', () => {
  it('pengurus unit boleh mengubah nama', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    const updated = await updatePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1', { nama: 'Nama Baru' })
    expect(updated.nama).toBe('Nama Baru')
  })

  it('non-PUSAT tidak boleh mengubah kode indeks', async () => {
    const { repo, store, audits } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    await expect(
      updatePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1', { kodeIndeks: 'PC.I.99' }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('p1')?.kodeIndeks).toBe('PC.I.40')
    expect(audits.some((a) => a.action === 'ACCESS_DENIED')).toBe(true)
  })

  it('PUSAT boleh mengubah kode indeks selama unik', async () => {
    const { repo } = fakeRepo({
      panitia: [
        panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' }),
        panitia({ id: 'p2', kodeIndeks: 'PC.II.40', unitId: 'unit-pc2' }),
      ],
    })
    const updated = await updatePanitiaSafariDaerah(repo, PUSAT, 'p1', { kodeIndeks: 'PC.I.41' })
    expect(updated.kodeIndeks).toBe('PC.I.41')
    await expect(
      updatePanitiaSafariDaerah(repo, PUSAT, 'p1', { kodeIndeks: 'PC.II.40' }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('panitia soft-delete tidak bisa diubah, harus dipulihkan', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', deletedAt: new Date() })],
    })
    await expect(
      updatePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1', { nama: 'X' }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })
})

describe('deactivatePanitiaSafariDaerah (non-aktifkan, ADR-018 PR-3)', () => {
  it('pengurus unit boleh menonaktifkan panitianya (soft-delete, baris tetap ada)', async () => {
    const { repo, store } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    const result = await deactivatePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1')
    expect(result.deletedAt).not.toBeNull()
    expect(store.size).toBe(1)
    expect(store.get('p1')?.kodeIndeks).toBe('PC.I.40')
  })

  it('pengurus unit lain ditolak dan dicatat ACCESS_DENIED', async () => {
    const { repo, store, audits } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    await expect(deactivatePanitiaSafariDaerah(repo, PENGURUS_LAIN, 'p1')).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(store.get('p1')?.deletedAt).toBeNull()
    expect(audits).toContainEqual({ action: 'ACCESS_DENIED', entityId: 'unit-pc1' })
  })

  it('panitia yang sudah nonaktif ditolak CONFLICT', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', deletedAt: new Date() })],
    })
    await expect(deactivatePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1')).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('panitia tidak ditemukan ditolak NOT_FOUND', async () => {
    const { repo } = fakeRepo()
    await expect(deactivatePanitiaSafariDaerah(repo, PUSAT, 'tidak-ada')).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('restorePanitiaSafariDaerah (ADR-018 PR-3)', () => {
  it('pengurus unit boleh memulihkan panitia soft-delete', async () => {
    const { repo, store } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', deletedAt: new Date() })],
    })
    const restored = await restorePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1')
    expect(restored.deletedAt).toBeNull()
    expect(store.size).toBe(1)
  })

  it('panitia yang masih aktif tidak bisa dipulihkan', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1' })],
    })
    await expect(restorePanitiaSafariDaerah(repo, PENGURUS_PC1, 'p1')).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('pengurus unit lain tidak boleh memulihkan', async () => {
    const { repo } = fakeRepo({
      panitia: [panitia({ id: 'p1', kodeIndeks: 'PC.I.40', unitId: 'unit-pc1', deletedAt: new Date() })],
    })
    await expect(restorePanitiaSafariDaerah(repo, PENGURUS_LAIN, 'p1')).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})
