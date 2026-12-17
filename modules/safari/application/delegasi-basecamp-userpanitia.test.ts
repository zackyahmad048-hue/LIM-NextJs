import { describe, it, expect } from 'vitest'
import {
  createDelegasiSafari,
  softDeleteDelegasiSafari,
  updateDelegasiSafari,
} from './delegasi-safari'
import {
  createBasecampBerpanitia,
  softDeleteBasecamp,
  updateBasecampBerpanitia,
} from './basecamp'
import { lepasTautanAkun, tautkanAkunKePanitia } from './user-panitia'
import type { DelegasiRepository, DelegasiSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'
import type { BasecampRecord, BasecampRepository } from '@/modules/safari/domain/basecamp.repository'
import type { UserPanitiaRecord, UserPanitiaRepository } from '@/modules/safari/domain/user-panitia.repository'
import { ApiError } from '@/lib/api/errors'

const MGR = { userId: 'mgr', role: 'OWNER', isPanitiaManager: true, canDeleteSent: true, ipAddress: undefined, canLink: true }
const PANITIA = { userId: 'panitia-user', role: 'PANITIA_SAFARI_DAERAH', isPanitiaManager: false, canDeleteSent: false, ipAddress: undefined, canLink: false }
const PW = { userId: 'pw-user', role: 'PW', isPanitiaManager: false, canDeleteSent: false, ipAddress: undefined, canLink: false }
const ABS = { userId: 'abs', role: 'ADMIN_BIDANG_SAFARI', isPanitiaManager: true, canDeleteSent: false, ipAddress: undefined, canLink: false }

function delegasiRepo() {
  const store = new Map<string, DelegasiSafariRecord>()
  let seq = 0
  const repo: DelegasiRepository = {
    createDelegasi: async () => { throw new Error('tidak dipakai') },
    createJurnal: async () => { throw new Error('tidak dipakai') },
    findDelegasiById: async (id) => store.get(id) ?? null,
    findDelegasiByUser: async () => null,
    createDelegasiDenganAkun: async () => { throw new Error('tidak dipakai') },
    resetSandiDelegasi: async () => { throw new Error('tidak dipakai') },
    listKandidatUserDelegasi: async () => [],
    createDelegasiSafari: async (data) => {
      const row = {
        id: `dg${++seq}`, titikMukimId: null, titikDakwahId: null, titikMukim: data.titikMukim ?? null, titikDakwah: data.titikDakwah ?? null, userId: data.userId,
        unitId: data.unitId, namaLengkap: data.namaLengkap, noHp: data.noHp, asalPondok: data.asalPondok ?? null,
        status: 'AKTIF', alasanGugur: null, kategoriDelegasi: 'NORMAL', sertifikasiAlQuran: false,
        panitiaSafariDaerahId: data.panitiaSafariDaerahId, createdById: data.createdById, deletedAt: null,
        asalDaerah: data.asalDaerah ?? null, jenisPondok: data.jenisPondok ?? null, himpunanPelajar: data.himpunanPelajar ?? null,
        unitPondok: data.unitPondok ?? null, kamar: data.kamar ?? null, dusun: data.dusun ?? null, rtRw: data.rtRw ?? null,
        desa: data.desaKelurahan ?? null, kecamatan: data.kecamatan ?? null, kabupatenKota: data.kabupatenKota ?? null,
        namaMediator: data.namaMediator ?? null, createdAt: new Date(), updatedAt: new Date(),
      } as DelegasiSafariRecord
      store.set(row.id, row)
      return row
    },
    updateDelegasiSafari: async (id, data) => {
      const row = store.get(id)!
      Object.assign(row, data)
      return row
    },
    softDeleteDelegasiSafari: async (id) => { store.get(id)!.deletedAt = new Date() },
    listDelegasiSafari: async () => ({ rows: [...store.values()], total: store.size }),
    findPanitiaIdByUserId: async (userId) => (userId === 'panitia-user' ? 'pan1' : null),
    findPanitiaById: async (id) =>
      id === 'pan1' ? { id, unitId: 'unit-pc1', deletedAt: null }
      : id === 'pan2' ? { id, unitId: 'unit-pc2', deletedAt: null }
      : id === 'pan-deleted' ? { id, unitId: 'unit-pc1', deletedAt: new Date() }
      : null,
    findUserById: async (id) => {
      if (id === 'user-baru' || id === 'user-d1') return { id, email: 'd1@lim.or.id', role: 'DELEGASI_SAFARI_DAERAH', deletedAt: null }
      if (id === 'user-pw') return { id, email: 'pw@lim.or.id', role: 'PW', deletedAt: null }
      if (id === 'user-deleted') return { id, email: 'del@lim.or.id', role: 'DELEGASI_SAFARI_DAERAH', deletedAt: new Date() }
      return null
    },
    findActiveDelegasiByUserId: async (userId) =>
      [...store.values()].find((r) => r.userId === userId && !r.deletedAt) ?? null,
    recordAudit: async () => {},
  }
  return { repo, store }
}

/** Profil delegasi wajib (ADR-019). */
const profil = {
  namaLengkap: 'Delegasi Baru',
  asalDaerah: 'Sidoarjo',
  jenisPondok: 'INDUK' as const,
  himpunanPelajar: 'Himpunan Pelajar Surabaya',
  kamar: 'A1',
  titikMukim: 'Rumah Pak RT',
  titikDakwah: 'Masjid Jami',
  dusun: 'Dusun 1',
  rtRw: 'RT 02 / RW 05',
  desaKelurahan: 'Sukasari',
  kecamatan: 'Sukasari',
  kabupatenKota: 'Kota Bandung',
  namaMediator: 'Bapak Hendra',
}

const delegasiInput = {
  userId: 'user-baru',
  noHp: '0812000000',
  ...profil,
}

describe('createDelegasiSafari', () => {
  it('panitia: panitiaSafariDaerahId klien diabaikan, unitId dari server', async () => {
    const { repo } = delegasiRepo()
    const row = await createDelegasiSafari(repo, PANITIA, { ...delegasiInput, panitiaSafariDaerahId: 'pan2' })
    expect(row.panitiaSafariDaerahId).toBe('pan1')
    expect(row.unitId).toBe('unit-pc1')
    expect(row.createdById).toBe('panitia-user')
  })

  it('pengelola tanpa panitia ditolak; PW ditolak', async () => {
    const { repo } = delegasiRepo()
    await expect(createDelegasiSafari(repo, MGR, delegasiInput)).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    await expect(createDelegasiSafari(repo, PW, delegasiInput)).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('user tidak ada -> NOT_FOUND; role salah -> VALIDATION_ERROR; user nonaktif -> VALIDATION_ERROR', async () => {
    const { repo } = delegasiRepo()
    await expect(createDelegasiSafari(repo, MGR, { ...delegasiInput, userId: 'tidak-ada', panitiaSafariDaerahId: 'pan1' }))
      .rejects.toMatchObject({ code: 'NOT_FOUND' })
    await expect(createDelegasiSafari(repo, MGR, { ...delegasiInput, userId: 'user-pw', panitiaSafariDaerahId: 'pan1' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    await expect(createDelegasiSafari(repo, MGR, { ...delegasiInput, userId: 'user-deleted', panitiaSafariDaerahId: 'pan1' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('satu user satu delegasi aktif: kedua -> CONFLICT', async () => {
    const { repo } = delegasiRepo()
    await createDelegasiSafari(repo, MGR, { ...delegasiInput, panitiaSafariDaerahId: 'pan1' })
    await expect(createDelegasiSafari(repo, MGR, { ...delegasiInput, panitiaSafariDaerahId: 'pan2' }))
      .rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('panitia soft-deleted ditolak (create)', async () => {
    const { repo } = delegasiRepo()
    await expect(createDelegasiSafari(repo, MGR, { ...delegasiInput, panitiaSafariDaerahId: 'pan-deleted' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('pindah panitia hanya pengelola; soft-delete oleh panitia pemilik', async () => {
    const { repo } = delegasiRepo()
    const row = await createDelegasiSafari(repo, PANITIA, delegasiInput)
    await expect(updateDelegasiSafari(repo, PANITIA, row.id, { ...profil, panitiaSafariDaerahId: 'pan2' }))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(updateDelegasiSafari(repo, MGR, row.id, { ...profil, panitiaSafariDaerahId: 'pan2' }))
      .resolves.toMatchObject({ panitiaSafariDaerahId: 'pan2', unitId: 'unit-pc2' })
    await expect(updateDelegasiSafari(repo, MGR, row.id, { ...profil, panitiaSafariDaerahId: 'pan-deleted' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    const row2 = await createDelegasiSafari(repo, PANITIA, { ...delegasiInput, userId: 'user-d1' })
    await expect(softDeleteDelegasiSafari(repo, PANITIA, row2.id)).resolves.toEqual({ id: row2.id })
  })
})

function basecampRepo() {
  const store = new Map<string, BasecampRecord>()
  let seq = 0
  const repo: BasecampRepository = {
    create: async () => { throw new Error('tidak dipakai') },
    createBerpanitia: async (data) => {
      const row = {
        id: `bc${++seq}`, nama: data.nama, alamat: data.alamat, provinsi: data.provinsi, kabupaten: data.kabupaten,
        kecamatan: data.kecamatan, dusun: data.dusun ?? null, kapasitas: data.kapasitas ?? 1,
        penanggungJawab: data.penanggungJawab ?? null, noHp: data.noHp ?? null, status: data.status ?? 'AKTIF',
        panitiaSafariDaerahId: data.panitiaSafariDaerahId, unitId: data.unitId, createdById: data.createdById,
        deletedAt: null, createdAt: new Date(), updatedAt: new Date(),
      } as BasecampRecord
      store.set(row.id, row)
      return row
    },
    updateBerpanitia: async (id, data) => { Object.assign(store.get(id)!, data); return store.get(id)! },
    softDeleteBerpanitia: async (id) => { store.get(id)!.deletedAt = new Date() },
    findPanitiaIdByUserId: async (userId) => (userId === 'panitia-user' ? 'pan1' : null),
    findPanitiaById: async (id) =>
      id === 'pan1' ? { id, unitId: 'unit-pc1', deletedAt: null }
      : id === 'pan2' ? { id, unitId: 'unit-pc2', deletedAt: null }
      : id === 'pan-deleted' ? { id, unitId: 'unit-pc1', deletedAt: new Date() }
      : null,
    recordAudit: async () => {},
    findMany: async () => [...store.values()],
    findById: async (id) => store.get(id) ?? null,
    createDelegasiBasecamp: async () => { throw new Error('tidak dipakai') },
    findDelegasiBasecampByDelegasi: async () => [],
  }
  return { repo, store }
}

const bcInput = {
  nama: 'Posko X', alamat: 'Jl. X', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'Kec',
}

describe('basecamp', () => {
  it('tanpa panitia ditolak untuk pengelola; panitia dipaksa server', async () => {
    const { repo } = basecampRepo()
    await expect(createBasecampBerpanitia(repo, MGR, bcInput)).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    const row = await createBasecampBerpanitia(repo, PANITIA, { ...bcInput, panitiaSafariDaerahId: 'pan2' })
    expect(row.panitiaSafariDaerahId).toBe('pan1')
    expect(row.unitId).toBe('unit-pc1')
  })

  it('panitia soft-deleted ditolak saat create basecamp', async () => {
    const { repo } = basecampRepo()
    await expect(createBasecampBerpanitia(repo, MGR, { ...bcInput, panitiaSafariDaerahId: 'pan-deleted' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('legacy (panitia NULL) tidak bisa diubah non-pengelola; pengelola bisa', async () => {
    const { repo, store } = basecampRepo()
    const legacy = { id: 'bc-legacy', panitiaSafariDaerahId: null } as BasecampRecord
    Object.assign(legacy, {
      nama: 'Legacy', alamat: 'A', provinsi: 'P', kabupaten: 'K', kecamatan: 'K', dusun: null, kapasitas: 1,
      penanggungJawab: null, noHp: null, status: 'AKTIF', unitId: null, createdById: null, deletedAt: null,
      createdAt: new Date(), updatedAt: new Date(),
    })
    store.set(legacy.id, legacy)
    await expect(updateBasecampBerpanitia(repo, PANITIA, 'bc-legacy', { nama: 'Baru' })).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(updateBasecampBerpanitia(repo, MGR, 'bc-legacy', { nama: 'Baru' })).resolves.toMatchObject({ nama: 'Baru' })
    await expect(softDeleteBasecamp(repo, PW, 'bc-legacy')).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})

function userPanitiaRepo() {
  const links = new Map<string, UserPanitiaRecord>()
  const repo: UserPanitiaRepository = {
    findUserById: async (id) =>
      id === 'u-panitia' ? { id, role: 'PANITIA_SAFARI_DAERAH', deletedAt: null }
      : id === 'u-pw' ? { id, role: 'PW', deletedAt: null }
      : null,
    findPanitiaById: async (id) => ({ id, deletedAt: null }),
    findLinkByUserId: async (userId) => links.get(userId) ?? null,
    listLinks: async () => [...links.values()],
    link: async (data) => {
      const row = { id: `up-${links.size + 1}`, ...data, createdAt: new Date(), updatedAt: new Date() }
      links.set(data.userId, row)
      return row
    },
    unlink: async (userId) => { links.delete(userId) },
    recordAudit: async () => {},
  }
  return { repo, links }
}

const PANITIA_ID = 'cjld2cjxh0000qzrmn831i7rn'

describe('userPanitia admin', () => {
  it('tautkan oleh bukan owner-sekretariat ditolak (ABS canLink=false)', async () => {
    const { repo } = userPanitiaRepo()
    await expect(tautkanAkunKePanitia(repo, ABS, { userId: 'u-panitia', panitiaSafariDaerahId: PANITIA_ID }))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('role target salah ditolak', async () => {
    const { repo } = userPanitiaRepo()
    await expect(tautkanAkunKePanitia(repo, MGR, { userId: 'u-pw', panitiaSafariDaerahId: PANITIA_ID }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('tautkan sukses, kedua kali CONFLICT, lepas sukses', async () => {
    const { repo } = userPanitiaRepo()
    await tautkanAkunKePanitia(repo, MGR, { userId: 'u-panitia', panitiaSafariDaerahId: PANITIA_ID })
    await expect(tautkanAkunKePanitia(repo, MGR, { userId: 'u-panitia', panitiaSafariDaerahId: PANITIA_ID }))
      .rejects.toMatchObject({ code: 'CONFLICT' })
    await expect(lepasTautanAkun(repo, MGR, { userId: 'u-panitia' })).resolves.toEqual({ userId: 'u-panitia' })
  })

  it('infra melempar ApiError shape (sanity import)', () => {
    expect(new ApiError('NOT_FOUND', 'x', 404).code).toBe('NOT_FOUND')
  })
})
