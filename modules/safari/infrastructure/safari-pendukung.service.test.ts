import { describe, it, expect, beforeEach, vi } from 'vitest'

const m = vi.hoisted(() => ({
  laporanSidakCreate: vi.fn(), laporanSidakFindMany: vi.fn(), laporanSidakCount: vi.fn(),
  delegasiFindUnique: vi.fn(), delegasiFindFirst: vi.fn(),
  userPanitiaFindUnique: vi.fn(), panitiaFindUnique: vi.fn(),
  delegasiBasecampCreate: vi.fn(), delegasiBasecampFindMany: vi.fn(),
  basecampFindUnique: vi.fn(),
  auditCreate: vi.fn(),
}))

vi.mock('@/lib/prisma', () => {
  const prismaMock = {
    laporanSidak: { create: m.laporanSidakCreate, findMany: m.laporanSidakFindMany, count: m.laporanSidakCount },
    delegasiSafari: { findUnique: m.delegasiFindUnique, findFirst: m.delegasiFindFirst },
    userPanitia: { findUnique: m.userPanitiaFindUnique },
    panitiaSafariDaerah: { findUnique: m.panitiaFindUnique },
    delegasiBasecamp: { create: m.delegasiBasecampCreate, findMany: m.delegasiBasecampFindMany },
    basecamp: { findUnique: m.basecampFindUnique },
    auditLog: { create: m.auditCreate },
    $transaction: async (cb: (tx: unknown) => Promise<unknown>) => cb(prismaMock),
  }
  return { prisma: prismaMock }
})

import {
  createLaporanSidakRecord,
  listLaporanSidak,
  createDelegasiBasecampRecord,
} from './safari.service'

const aktor = (role: string, extra: Record<string, unknown> = {}) =>
  ({ userId: `u-${role}`, role, accountType: 'PERSONAL', ...extra }) as never

const delegasiPan1 = { id: 'dg1', userId: 'delegasi-user', panitiaSafariDaerahId: 'pan1', unitId: 'unit1' }

beforeEach(() => {
  Object.values(m).forEach((fn) => fn.mockReset())
  m.auditCreate.mockResolvedValue({ id: 'audit1' })
  m.laporanSidakCreate.mockResolvedValue({ id: 'sid1' })
  m.laporanSidakFindMany.mockResolvedValue([])
  m.laporanSidakCount.mockResolvedValue(0)
  m.delegasiBasecampCreate.mockResolvedValue({ id: 'lb1' })
  m.basecampFindUnique.mockResolvedValue({ id: 'bc1' })
})


describe('laporan sidak (service)', () => {
  const input = { delegasiId: 'dg1', tanggalSidak: '2026-02-20', kondisiKegiatan: 'Kegiatan lancar', kondisiDelegasi: 'Sehat' }

  it('panitia tidak boleh membuat sidak', async () => {
    await expect(createLaporanSidakRecord(input, aktor('PANITIA_SAFARI_DAERAH'))).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('PW: delegasi di luar cakupan tampak tidak ditemukan', async () => {
    m.delegasiFindUnique.mockResolvedValue(null)
    await expect(createLaporanSidakRecord(input, aktor('PW', { organisasiId: 'unit1' }))).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(m.laporanSidakCreate).not.toHaveBeenCalled()
  })

  it('PW: delegasi dalam cakupan berhasil dengan audit', async () => {
    m.delegasiFindUnique.mockResolvedValue(delegasiPan1)
    await createLaporanSidakRecord(input, aktor('PW', { organisasiId: 'unit1' }))
    expect(m.laporanSidakCreate.mock.calls[0]?.[0].data).toMatchObject({ penilaiId: 'u-PW', delegasiId: 'dg1' })
    expect(m.auditCreate.mock.calls[0]?.[0].data).toMatchObject({ action: 'SAFARI_SIDAK_CREATED' })
  })

  it('list: delegasi dan panitia mendapat daftar kosong tanpa query', async () => {
    expect(await listLaporanSidak({ page: 1, limit: 10 }, aktor('DELEGASI_SAFARI_DAERAH'))).toEqual({ items: [], total: 0 })
    expect(await listLaporanSidak({ page: 1, limit: 10 }, aktor('PANITIA_SAFARI_DAERAH'))).toEqual({ items: [], total: 0 })
    expect(m.laporanSidakFindMany).not.toHaveBeenCalled()
  })
})

describe('tautan basecamp delegasi (service)', () => {
  it('createDelegasiBasecamp: input kosong ditolak Zod sebelum DB', async () => {
    await expect(createDelegasiBasecampRecord(
      { delegasiId: 'dg1', basecampId: '', tanggalMasuk: '2026-02-20' },
      aktor('OWNER'),
    )).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    expect(m.delegasiBasecampCreate).not.toHaveBeenCalled()
  })
})
