import { describe, it, expect } from 'vitest'
import {
  hapusDraft,
  hapusTerkirim,
  kirimLaporan,
  simpanDraft,
  type LaporanSafariActor,
} from './laporan-safari'
import type {
  LaporanSafariAuditDraft,
  LaporanSafariRepository,
  PanitiaInfo,
} from '@/modules/safari/domain/laporan-safari.repository'
import type {
  JenisLaporanSafari,
  LaporanSafariRow,
} from '@/modules/safari/domain/laporan-safari.types'

const MGR: LaporanSafariActor = { userId: 'mgr-1', isPanitiaManager: true, canDelete: true }
const ABS: LaporanSafariActor = { userId: 'abs-1', isPanitiaManager: true, canDelete: false }
const PANITIA: LaporanSafariActor = { userId: 'panitia-user', isPanitiaManager: false, canDelete: false }
const PW: LaporanSafariActor = { userId: 'pw-user', isPanitiaManager: false, canDelete: false }

const PANITIA_BY_ID: Record<string, PanitiaInfo> = {
  pan1: { id: 'pan1', unitId: 'unit-pc1' },
  pan2: { id: 'pan2', unitId: 'unit-pc2' },
}
const MAPPING: Record<string, string> = { 'panitia-user': 'pan1' }

type AuditCall = LaporanSafariAuditDraft & { entityId?: string }

function fakeRepo(opts: { failAuditOnDeleteSent?: boolean; failDeleteSentCount0?: boolean } = {}) {
  const store = new Map<string, Map<string, LaporanSafariRow>>()
  const audits: AuditCall[] = []
  let seq = 0
  const table = (jenis: JenisLaporanSafari) => {
    let t = store.get(jenis)
    if (!t) { t = new Map(); store.set(jenis, t) }
    return t
  }
  const repo: LaporanSafariRepository = {
    list: async (jenis, filter) => {
      const rows = [...table(jenis).values()].filter((r) =>
        (!filter.periode || r.periode === filter.periode) &&
        (!filter.panitiaSafariDaerahId || r.panitiaSafariDaerahId === filter.panitiaSafariDaerahId) &&
        (!filter.status || r.status === filter.status))
      return { rows: rows.slice((filter.page - 1) * filter.limit, filter.page * filter.limit), total: rows.length }
    },
    findById: async (jenis, id) => table(jenis).get(id) ?? null,
    findByPanitiaPeriode: async (jenis, panitiaId, periode) =>
      [...table(jenis).values()].find((r) => r.panitiaSafariDaerahId === panitiaId && r.periode === periode && !r.deletedAt) ?? null,
    create: async (jenis, data, audit) => {
      audits.push(audit)
      const row: LaporanSafariRow = {
        id: `lap-${jenis}-${++seq}`,
        panitiaSafariDaerahId: data.panitiaSafariDaerahId,
        periode: data.periode,
        status: 'DRAFT',
        unitId: data.unitId,
        createdById: data.createdById,
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...Object.fromEntries(Object.entries(data.fields).map(([k, v]) => [k, v ?? null])),
      }
      table(jenis).set(row.id, row)
      return row
    },
    update: async (jenis, id, fields, audit, status) => {
      audits.push(audit)
      const row = table(jenis).get(id)
      if (!row || row.status !== status || row.deletedAt) return 0
      Object.assign(row, Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v ?? null])))
      return 1
    },
    markSent: async (jenis, id, audit) => {
      audits.push(audit)
      const row = table(jenis).get(id)
      if (!row || row.status !== 'DRAFT' || row.deletedAt) return 0
      row.status = 'DIKIRIM'
      return 1
    },
    deleteDraft: async (jenis, id, audit) => {
      audits.push(audit)
      const row = table(jenis).get(id)
      if (!row || row.status !== 'DRAFT') return 0
      table(jenis).delete(id)
      return 1
    },
    deleteSentWithAudit: async (jenis, id, audit) => {
      if (opts.failAuditOnDeleteSent) throw new Error('audit gagal')
      // Simulasi rollback transaksi: count 0 -> throw, audit tidak tercatat, baris utuh.
      if (opts.failDeleteSentCount0) {
        const { ApiError } = await import('@/lib/api/errors')
        throw new ApiError('NOT_FOUND', 'Laporan terkirim tidak ditemukan atau tidak dapat dihapus', 404)
      }
      audits.push({ ...audit, entityId: id })
      table(jenis).delete(id)
    },
    findPanitiaIdByUserId: async (userId) => MAPPING[userId] ?? null,
    findPanitiaById: async (id) => PANITIA_BY_ID[id] ?? null,
    recordAudit: async (audit) => { audits.push(audit) },
    ringkasanTerkirimPerPanitia: async () => [],
  }
  return { repo, audits, table }
}

async function seedDraft(repo: LaporanSafariRepository, actor: LaporanSafariActor, fields: Record<string, string | number | undefined> = {}) {
  return simpanDraft(repo, actor, 'II', {
    panitiaSafariDaerahId: actor.isPanitiaManager ? 'pan1' : undefined,
    periode: '1448H',
    fields: { cekKegiatanDelegasi: 'Ada', konsumsi: 'Nasi', ...fields },
  })
}

describe('simpanDraft', () => {
  it('pengelola membuat draft dengan unitId dari server (panitia)', async () => {
    const { repo, audits } = fakeRepo()
    const row = await seedDraft(repo, MGR)
    expect(row.panitiaSafariDaerahId).toBe('pan1')
    expect(row.unitId).toBe('unit-pc1')
    expect(row.createdById).toBe('mgr-1')
    expect(audits.some((a) => a.action === 'LAPORAN_SAFARI_CREATED')).toBe(true)
  })

  it('panitia: panitiaId dari klien diabaikan, dipaksa dari UserPanitia', async () => {
    const { repo } = fakeRepo()
    const row = await simpanDraft(repo, PANITIA, 'II', {
      panitiaSafariDaerahId: 'pan2',
      periode: '1448H',
      fields: { konsumsi: 'Nasi' },
    })
    expect(row.panitiaSafariDaerahId).toBe('pan1')
    expect(row.unitId).toBe('unit-pc1')
  })

  it('panitia tidak bisa menulis untuk panitia lain (klien pan2 tanpa mapping ke pan2)', async () => {
    const { repo, audits } = fakeRepo()
    const row = await simpanDraft(repo, PANITIA, 'II', {
      panitiaSafariDaerahId: 'pan2',
      periode: '1448H',
      fields: {},
    })
    expect(row.panitiaSafariDaerahId).not.toBe('pan2')
    expect(audits.some((a) => a.action === 'ACCESS_DENIED')).toBe(false)
  })

  it('akun tanpa pemetaan (termasuk PW) ditolak FORBIDDEN + audit ACCESS_DENIED', async () => {
    const { repo, audits } = fakeRepo()
    await expect(seedDraft(repo, PW)).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(audits.some((a) => a.action === 'ACCESS_DENIED')).toBe(true)
  })

  it('draft yang sama (panitia, periode) diperbarui, bukan dibuat baru', async () => {
    const { repo } = fakeRepo()
    const first = await seedDraft(repo, MGR)
    const second = await simpanDraft(repo, MGR, 'II', {
      panitiaSafariDaerahId: 'pan1', periode: '1448H', fields: { konsumsi: 'Diubah' },
    })
    expect(second.id).toBe(first.id)
    expect(second.konsumsi).toBe('Diubah')
  })

  it('laporan terkirim: panitia ditolak (CONFLICT), pengelola boleh memperbaiki + audit before/after', async () => {
    const { repo, audits } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(seedDraft(repo, PANITIA)).rejects.toMatchObject({ code: 'CONFLICT' })
    const fixed = await simpanDraft(repo, MGR, 'II', {
      panitiaSafariDaerahId: 'pan1', periode: '1448H', fields: { konsumsi: 'Direvisi' },
    })
    expect(fixed.status).toBe('DIKIRIM')
    expect(fixed.konsumsi).toBe('Direvisi')
    const audit = audits.find((a) => a.action === 'LAPORAN_SAFARI_UPDATED_SENT')
    expect((audit?.metadata?.before as Record<string, unknown>)?.konsumsi).toBe('Nasi')
    expect((audit?.metadata?.after as Record<string, unknown>)?.konsumsi).toBe('Direvisi')
  })
})

describe('kirimLaporan', () => {
  it('ditolak bila field belum lengkap (VALIDATION_ERROR)', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR)
    await expect(kirimLaporan(repo, MGR, 'II', row.id)).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('panitia sendiri bisa kirim; kirim kedua CONFLICT; audit SEND tercatat', async () => {
    const { repo, audits } = fakeRepo()
    const row = await seedDraft(repo, PANITIA, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    const sent = await kirimLaporan(repo, PANITIA, 'II', row.id)
    expect(sent.status).toBe('DIKIRIM')
    expect(audits.some((a) => a.action === 'LAPORAN_SAFARI_SEND')).toBe(true)
    await expect(kirimLaporan(repo, PANITIA, 'II', row.id)).rejects.toMatchObject({ code: 'CONFLICT' })
    await expect(kirimLaporan(repo, MGR, 'II', row.id)).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('panitia lain tidak bisa kirim laporan panitia lain (FORBIDDEN)', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    const other: LaporanSafariActor = { userId: 'panitia-lain', isPanitiaManager: false, canDelete: false }
    // panitia-lain tidak punya mapping sama sekali
    await expect(kirimLaporan(repo, other, 'II', row.id)).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})

describe('hapusDraft / hapusTerkirim', () => {
  it('hapusDraft hanya OWNER; panitia dan pengelola non-OWNER ditolak', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR)
    await expect(hapusDraft(repo, PANITIA, 'II', row.id)).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(hapusDraft(repo, ABS, 'II', row.id)).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(hapusDraft(repo, MGR, 'II', row.id)).resolves.toEqual({ id: row.id })
  })

  it('hapusDraft pada laporan DIKIRIM ditolak CONFLICT', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(hapusDraft(repo, MGR, 'II', row.id)).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('hapusTerkirim oleh ADMIN_BIDANG_SAFARI (canDelete=false) ditolak', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(hapusTerkirim(repo, ABS, 'II', row.id, 'salah kirim periode laporan')).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('hapusTerkirim oleh OWNER/SEKRETARIAT: audit snapshot + alasan, baris terhapus', async () => {
    const { repo, audits } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await hapusTerkirim(repo, MGR, 'II', row.id, 'salah kirim periode laporan')
    const audit = audits.find((a) => a.action === 'LAPORAN_SAFARI_DELETE_DIKIRIM')
    expect(audit?.metadata?.alasan).toBe('salah kirim periode laporan')
    const snapshot = audit?.metadata?.snapshot as Record<string, unknown>
    expect(snapshot.panitiaSafariDaerahId).toBe('pan1')
    expect(snapshot.periode).toBe('1448H')
    expect(await repo.findById('II', row.id)).toBeNull()
  })

  it('audit gagal membatalkan hapus terkirim (baris tetap ada)', async () => {
    const { repo } = fakeRepo({ failAuditOnDeleteSent: true })
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(hapusTerkirim(repo, MGR, 'II', row.id, 'salah kirim periode laporan')).rejects.toThrow('audit gagal')
    expect(await repo.findById('II', row.id)).not.toBeNull()
  })

  it('deleteSentWithAudit count 0 -> NOT_FOUND dan tidak ada audit tersisa (rollback)', async () => {
    const { repo, audits } = fakeRepo({ failDeleteSentCount0: true })
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(hapusTerkirim(repo, MGR, 'II', row.id, 'salah kirim periode laporan')).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(audits.some((a) => a.action === 'LAPORAN_SAFARI_DELETE_DIKIRIM')).toBe(false)
    expect(await repo.findById('II', row.id)).not.toBeNull()
  })

  it('alasan kurang dari 10 karakter ditolak', async () => {
    const { repo } = fakeRepo()
    const row = await seedDraft(repo, MGR, {
      kondisiEkonomiMasyarakat: 'Baik', sikapPerhatianPcPwHimasal: 'Baik',
      cekDataDelegasiDanMediator: 'OK', sowanTokohMasyarakat: 'Ada',
    })
    await kirimLaporan(repo, MGR, 'II', row.id)
    await expect(hapusTerkirim(repo, MGR, 'II', row.id, 'salah')).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })
})
