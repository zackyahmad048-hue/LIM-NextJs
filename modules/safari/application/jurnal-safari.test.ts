import { describe, it, expect } from 'vitest'
import {
  daftarBelumMengisi,
  hapusJurnal,
  hariIniWibUtc,
  kirimJurnal,
  normalisasiTanggalUtc,
  perbaikiJurnal,
  rosterJurnal,
  type JurnalActor,
} from './jurnal-safari'
import type {
  DelegasiRingkas,
  JurnalSafariAuditDraft,
  JurnalSafariRecord,
  JurnalSafariRepository,
} from '@/modules/safari/domain/jurnal-safari.repository'
import type { KirimJurnalInput } from '@/modules/safari/domain/jurnal-safari.schema'
import { ApiError } from '@/lib/api/errors'

// Rentang Ramadan terverifikasi data kalender (1447H ~ Feb-Mar 2026).
const RAMADAN = new Date(2026, 1, 20)

const MGR: JurnalActor = { userId: 'mgr', role: 'OWNER', isPanitiaManager: true, canDelete: true }
const ABS: JurnalActor = { userId: 'abs', role: 'ADMIN_BIDANG_SAFARI', isPanitiaManager: true, canDelete: false }
const DELEGASI: JurnalActor = { userId: 'user-d1', role: 'DELEGASI_SAFARI_DAERAH', isPanitiaManager: false, canDelete: false }
const PANITIA: JurnalActor = { userId: 'panitia-user', role: 'PANITIA_SAFARI_DAERAH', isPanitiaManager: false, canDelete: false }
const PW: JurnalActor = { userId: 'pw-user', role: 'PW', isPanitiaManager: false, canDelete: false }

function delegasi(partial: Partial<DelegasiRingkas> & { id: string }): DelegasiRingkas {
  return { userId: 'user-d1', panitiaSafariDaerahId: 'pan1', namaLengkap: 'Delegasi 1', status: 'AKTIF', deletedAt: null, ...partial }
}

function fakeRepo(delegasis: DelegasiRingkas[] = [delegasi({ id: 'd1' }), delegasi({ id: 'd2', userId: 'user-d2', namaLengkap: 'Delegasi 2' })]) {
  const store = new Map<string, JurnalSafariRecord>()
  const audits: Array<JurnalSafariAuditDraft & { entityId?: string }> = []
  let seq = 0
  const repo: JurnalSafariRepository = {
    create: async (data, audit) => {
      const dupe = [...store.values()].some((r) => r.delegasiId === data.delegasiId && r.tanggal.getTime() === data.tanggal.getTime())
      if (dupe) throw new ApiError('CONFLICT', 'Jurnal tanggal ini sudah terkirim', 409)
      audits.push({ ...audit, entityId: `j${seq + 1}` })
      const row = {
        id: `j${++seq}`, delegasiId: data.delegasiId, tanggal: data.tanggal,
        kultumDilaksanakan: data.kultumDilaksanakan ?? false, kultumIsi: data.kultumIsi ?? null,
        kultumJumlahJamaah: null, kultumCatatan: null,
        muasyarohDilaksanakan: data.muasyarohDilaksanakan ?? false, muasyarohCatatan: data.muasyarohCatatan ?? null,
        imamSubuh: data.imamSubuh ?? false, imamDzuhur: data.imamDzuhur ?? false, imamAshar: data.imamAshar ?? false,
        imamMaghrib: data.imamMaghrib ?? false, imamIsya: data.imamIsya ?? false,
        imamTarawihDilaksanakan: data.imamTarawihDilaksanakan ?? false,
        mengajarTpqDilaksanakan: data.mengajarTpqDilaksanakan ?? false, jumlahSantriTpq: data.jumlahSantriTpq ?? null, pelajaranTpq: data.pelajaranTpq ?? null,
        ngajiKupingDilaksanakan: data.ngajiKupingDilaksanakan ?? false, ngajiKupingMateri: data.ngajiKupingMateri ?? null,
        kuliahSubuhDilaksanakan: data.kuliahSubuhDilaksanakan ?? false, kulsubIsi: data.kulsubIsi ?? null,
        kulsubJumlahJamaah: null, kulsubCatatan: null,
        ziarahMakamDilaksanakan: data.ziarahMakamDilaksanakan ?? false, ziarahCatatan: data.ziarahCatatan ?? null,
        baktiSosialDilaksanakan: data.baktiSosialDilaksanakan ?? false, baktiSosialCatatan: data.baktiSosialCatatan ?? null,
        kegiatanPositifLain: data.kegiatanPositifLain ?? null, adaKendala: data.adaKendala ?? false,
        kendalaCatatan: data.kendalaCatatan ?? null, catatanUmum: data.catatanUmum ?? null,
        createdById: data.createdById, deletedAt: null, createdAt: new Date(), updatedAt: new Date(),
      } as JurnalSafariRecord
      store.set(row.id, row)
      return row
    },
    findById: async (id) => store.get(id) ?? null,
    update: async (id, fields, audit) => {
      const row = store.get(id)
      if (!row) return 0
      audits.push({ ...audit, entityId: id })
      Object.assign(row, fields)
      return 1
    },
    deleteWithAudit: async (id, audit) => {
      audits.push({ ...audit, entityId: id })
      store.delete(id)
    },
    list: async () => ({
      rows: [...store.values()].map((r) => ({
        ...r,
        delegasiNama: delegasis.find((d) => d.id === r.delegasiId)?.namaLengkap ?? r.delegasiId,
      })),
      total: store.size,
    }),
    listRoster: async (filter) =>
      delegasis
        .filter((d) => d.status === 'AKTIF' && !d.deletedAt)
        .filter((d) => !filter.panitiaSafariDaerahId || d.panitiaSafariDaerahId === filter.panitiaSafariDaerahId)
        .filter((d) => !filter.delegasiId || d.id === filter.delegasiId)
        .map((d) => {
          const jurnal: Record<string, string> = {}
          for (const row of store.values()) {
            if (row.delegasiId !== d.id) continue
            if (row.tanggal < filter.dari || row.tanggal > filter.sampai) continue
            jurnal[row.tanggal.toISOString().slice(0, 10)] = row.id
          }
          return {
            delegasiId: d.id,
            namaLengkap: d.namaLengkap,
            panitiaSafariDaerahId: d.panitiaSafariDaerahId,
            jurnal,
          }
        }),
    findDelegasiById: async (id) => delegasis.find((d) => d.id === id) ?? null,
    findDelegasiByUserId: async (userId) => delegasis.find((d) => d.userId === userId && d.status === 'AKTIF') ?? null,
    findPanitiaIdByUserId: async (userId) => (userId === 'panitia-user' ? 'pan1' : null),
    listBelumMengisi: async (tanggal, panitiaId) => {
      const filled = new Set([...store.values()].filter((r) => r.tanggal.getTime() === tanggal.getTime()).map((r) => r.delegasiId))
      return delegasis
        .filter((d) => d.status === 'AKTIF' && !d.deletedAt && !filled.has(d.id) && (!panitiaId || d.panitiaSafariDaerahId === panitiaId))
        .map((d) => ({ delegasiId: d.id, namaLengkap: d.namaLengkap, panitiaSafariDaerahId: d.panitiaSafariDaerahId }))
    },
    recordAudit: async (audit) => { audits.push(audit) },
  }
  return { repo, audits, store }
}

function baseInput(partial: Partial<KirimJurnalInput> = {}): KirimJurnalInput {
  return {
    tanggal: RAMADAN,
    kultumDilaksanakan: true, kultumIsi: 'Kultum', muasyarohDilaksanakan: false,
    imamSubuh: true, imamDzuhur: true, imamAshar: true, imamMaghrib: true, imamIsya: true,
    imamTarawihDilaksanakan: false, mengajarTpqDilaksanakan: false, ngajiKupingDilaksanakan: false,
    kuliahSubuhDilaksanakan: false, ziarahMakamDilaksanakan: false,
    kendalaCatatan: '-', catatanUmum: 'Catatan harian',
    ...partial,
  } as KirimJurnalInput
}

describe('kirimJurnal', () => {
  it('delegasi: delegasiId dipaksa dari akunnya (input lain diabaikan)', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput({ delegasiId: 'd2' }))
    expect(row.delegasiId).toBe('d1')
  })

  it('pengelola: delegasiId wajib dari input', async () => {
    const { repo } = fakeRepo()
    await expect(kirimJurnal(repo, MGR, baseInput())).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    const row = await kirimJurnal(repo, MGR, baseInput({ delegasiId: 'd2' }))
    expect(row.delegasiId).toBe('d2')
  })

  it('PW dan PANITIA tidak boleh menulis (FORBIDDEN)', async () => {
    const { repo } = fakeRepo()
    await expect(kirimJurnal(repo, PW, baseInput({ delegasiId: 'd1' }))).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(kirimJurnal(repo, PANITIA, baseInput({ delegasiId: 'd1' }))).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('jurnal ganda untuk (delegasi, tanggal) sama -> CONFLICT, bukan update', async () => {
    const { repo, store } = fakeRepo()
    await kirimJurnal(repo, DELEGASI, baseInput())
    await expect(kirimJurnal(repo, DELEGASI, baseInput())).rejects.toMatchObject({ code: 'CONFLICT' })
    expect(store.size).toBe(1)
  })

  it('adaKendala diturunkan dari teks kendala saat kirim', async () => {
    const { repo } = fakeRepo()
    const ada = await kirimJurnal(repo, DELEGASI, baseInput({ kendalaCatatan: 'Hujan deras' }))
    expect(ada.adaKendala).toBe(true)
    const tidak = await kirimJurnal(repo, MGR, baseInput({ delegasiId: 'd2', kendalaCatatan: '-' }))
    expect(tidak.adaKendala).toBe(false)
  })

  it('delegasi ditolak untuk tanggal masa depan', async () => {    const { repo } = fakeRepo()
    const future = new Date(Date.now() + 3 * 86_400_000)
    // Di luar rentang Ramadan pun VALIDATION_ERROR; khusus masa depan dicek setelah rentang bila dalam rentang.
    await expect(kirimJurnal(repo, DELEGASI, baseInput({ tanggal: future }))).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })
})

describe('perbaikiJurnal', () => {
  it('delegasi tidak bisa perbaiki jurnalnya setelah terkirim (FORBIDDEN)', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput())
    await expect(perbaikiJurnal(repo, DELEGASI, row.id, { catatanUmum: 'ubah' })).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('pengelola bisa perbaiki, audit before/after tercatat', async () => {
    const { repo, audits } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput())
    const fixed = await perbaikiJurnal(repo, ABS, row.id, { catatanUmum: 'koreksi' })
    expect(fixed.catatanUmum).toBe('koreksi')
    const audit = audits.find((a) => a.action === 'JURNAL_SAFARI_UPDATED')
    expect((audit?.metadata?.after as Record<string, unknown>).catatanUmum).toBe('koreksi')
  })
})

describe('hapusJurnal', () => {
  it('ADMIN_BIDANG_SAFARI tidak boleh hapus (canDelete=false)', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, MGR, baseInput({ delegasiId: 'd1' }))
    await expect(hapusJurnal(repo, ABS, row.id, { alasan: 'salah tanggal jurnal' })).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('OWNER boleh hapus dengan alasan + snapshot audit', async () => {
    const { repo, audits } = fakeRepo()
    const row = await kirimJurnal(repo, MGR, baseInput({ delegasiId: 'd1' }))
    await hapusJurnal(repo, MGR, row.id, { alasan: 'salah tanggal jurnal' })
    const audit = audits.find((a) => a.action === 'JURNAL_SAFARI_DELETE')
    expect(audit?.metadata?.alasan).toBe('salah tanggal jurnal')
    expect((audit?.metadata?.snapshot as Record<string, unknown>).delegasiId).toBe('d1')
    expect(await repo.findById(row.id)).toBeNull()
  })

  it('alasan kurang dari 10 karakter ditolak use case', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, MGR, baseInput({ delegasiId: 'd1' }))
    await expect(hapusJurnal(repo, MGR, row.id, { alasan: 'salah' })).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })
})

describe('perbaikiJurnal konsistensi (merge lama+input)', () => {
  it('adaKendala diturunkan dari teks kendala (tanda hubung atau "tidak ada" berarti tidak ada kendala)', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput())
    await expect(perbaikiJurnal(repo, MGR, row.id, { kendalaCatatan: 'Hujan deras' }))
      .resolves.toMatchObject({ adaKendala: true })
    await expect(perbaikiJurnal(repo, MGR, row.id, { kendalaCatatan: 'tidak ada' }))
      .resolves.toMatchObject({ adaKendala: false })
  })

  it('kultumDilaksanakan=true tanpa kultumIsi ditolak', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput({ kultumDilaksanakan: false, kultumIsi: undefined }))
    await expect(perbaikiJurnal(repo, MGR, row.id, { kultumDilaksanakan: true })).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('kendala dan catatan wajib diisi (dikosongkan ditolak)', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(repo, DELEGASI, baseInput({ catatanUmum: 'isi lama' }))
    await expect(perbaikiJurnal(repo, MGR, row.id, { catatanUmum: '' })).rejects.toMatchObject({
      code: 'VALIDATION_ERROR',
    })
    await expect(perbaikiJurnal(repo, MGR, row.id, { kendalaCatatan: '' })).rejects.toMatchObject({
      code: 'VALIDATION_ERROR',
    })
  })

  it('melepas centang kegiatan juga mengosongkan isi turunannya', async () => {
    const { repo } = fakeRepo()
    const row = await kirimJurnal(
      repo,
      DELEGASI,
      baseInput({ mengajarTpqDilaksanakan: true, pelajaranTpq: 'Hafalan juz 30', jumlahSantriTpq: 15 }),
    )
    const fixed = await perbaikiJurnal(repo, MGR, row.id, { mengajarTpqDilaksanakan: false })
    expect(fixed.mengajarTpqDilaksanakan).toBe(false)
    expect(fixed.pelajaranTpq).toBeNull()
    expect(fixed.jumlahSantriTpq).toBeNull()
  })
})

describe('rosterJurnal', () => {
  it('baris = delegasi aktif, sel terisi menandai tanggal yang sudah diisi', async () => {
    const { repo } = fakeRepo()
    await kirimJurnal(repo, DELEGASI, baseInput({ delegasiId: 'd1', tanggal: new Date(Date.UTC(2026, 1, 20)) }))
    const roster = await rosterJurnal(repo, {
      dari: new Date(Date.UTC(2026, 1, 19)),
      sampai: new Date(Date.UTC(2026, 1, 21)),
    })
    const d1 = roster.find((r) => r.delegasiId === 'd1')
    const d2 = roster.find((r) => r.delegasiId === 'd2')
    expect(d1?.jurnal['2026-02-20']).toBeTruthy()
    expect(d2?.jurnal['2026-02-20']).toBeUndefined()
  })

  it('delegasi nonaktif tidak masuk roster', async () => {
    const { repo } = fakeRepo([
      delegasi({ id: 'd1' }),
      delegasi({ id: 'd3', status: 'GUGUR', namaLengkap: 'Delegasi 3' }),
    ])
    const roster = await rosterJurnal(repo, {
      dari: new Date(Date.UTC(2026, 1, 19)),
      sampai: new Date(Date.UTC(2026, 1, 21)),
    })
    expect(roster.map((r) => r.delegasiId)).toEqual(['d1'])
  })
})

describe('tanggal UTC eksplisit', () => {
  it('normalisasiTanggalUtc memakai komponen UTC', () => {
    const d = normalisasiTanggalUtc(new Date('2026-02-20T23:30:00.000Z'))
    expect(d.getTime()).toBe(Date.UTC(2026, 1, 20))
  })

  it('hariIniWibUtc untuk instant 2026-02-20T17:30Z adalah 2026-02-21 (WIB sudah lewat tengah malam)', () => {
    const wib = hariIniWibUtc(new Date('2026-02-20T17:30:00.000Z'))
    expect(wib.getTime()).toBe(Date.UTC(2026, 1, 21))
  })
})

describe('daftarBelumMengisi', () => {
  it('pengelola melihat delegasi yang belum mengisi pada tanggal itu', async () => {
    const { repo } = fakeRepo()
    await kirimJurnal(repo, DELEGASI, baseInput())
    const rows = await daftarBelumMengisi(repo, MGR, RAMADAN)
    expect(rows.map((r) => r.delegasiId)).toEqual(['d2'])
  })

  it('panitia hanya delegasi panitianya; delegasi ditolak', async () => {
    const { repo } = fakeRepo()
    const rows = await daftarBelumMengisi(repo, PANITIA, RAMADAN)
    expect(rows.length).toBe(2)
    await expect(daftarBelumMengisi(repo, DELEGASI, RAMADAN)).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})
