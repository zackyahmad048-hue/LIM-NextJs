import { describe, it, expect, beforeEach, vi } from 'vitest'

const m = vi.hoisted(() => ({
  titikMukimCreate: vi.fn(), titikMukimUpdateMany: vi.fn(), titikMukimFindUnique: vi.fn(), titikMukimFindUniqueOrThrow: vi.fn(),
  titikDakwahCreate: vi.fn(), titikDakwahUpdateMany: vi.fn(), titikDakwahFindUnique: vi.fn(), titikDakwahFindUniqueOrThrow: vi.fn(),
  mediatorCreate: vi.fn(), mediatorFindUnique: vi.fn(),
  laporanSidakCreate: vi.fn(), laporanSidakFindMany: vi.fn(), laporanSidakCount: vi.fn(),
  delegasiFindUnique: vi.fn(), delegasiFindFirst: vi.fn(),
  userPanitiaFindUnique: vi.fn(), panitiaFindUnique: vi.fn(),
  delegasiMediatorCreate: vi.fn(), delegasiMediatorFindMany: vi.fn(),
  delegasiBasecampCreate: vi.fn(), delegasiBasecampFindMany: vi.fn(),
  basecampFindUnique: vi.fn(),
  auditCreate: vi.fn(),
}))

vi.mock('@/lib/prisma', () => {
  const prismaMock = {
    titikMukim: { create: m.titikMukimCreate, updateMany: m.titikMukimUpdateMany, findUnique: m.titikMukimFindUnique, findUniqueOrThrow: m.titikMukimFindUniqueOrThrow, findMany: vi.fn() },
    titikDakwah: { create: m.titikDakwahCreate, updateMany: m.titikDakwahUpdateMany, findUnique: m.titikDakwahFindUnique, findUniqueOrThrow: m.titikDakwahFindUniqueOrThrow, findMany: vi.fn() },
    mediator: { create: m.mediatorCreate, findUnique: m.mediatorFindUnique },
    laporanSidak: { create: m.laporanSidakCreate, findMany: m.laporanSidakFindMany, count: m.laporanSidakCount },
    delegasiSafari: { findUnique: m.delegasiFindUnique, findFirst: m.delegasiFindFirst },
    userPanitia: { findUnique: m.userPanitiaFindUnique },
    panitiaSafariDaerah: { findUnique: m.panitiaFindUnique },
    delegasiMediator: { create: m.delegasiMediatorCreate, findMany: m.delegasiMediatorFindMany },
    delegasiBasecamp: { create: m.delegasiBasecampCreate, findMany: m.delegasiBasecampFindMany },
    basecamp: { findUnique: m.basecampFindUnique },
    auditLog: { create: m.auditCreate },
    $transaction: async (cb: (tx: unknown) => Promise<unknown>) => cb(prismaMock),
  }
  return { prisma: prismaMock }
})

import {
  createTitikMukimRecord,
  updateTitikMukimRecord,
  createMediatorRecord,
  createLaporanSidakRecord,
  listLaporanSidak,
  createDelegasiMediatorRecord,
  createDelegasiBasecampRecord,
  listDelegasiMediatorByDelegasi,
} from './safari.service'

const aktor = (role: string, extra: Record<string, unknown> = {}) =>
  ({ userId: `u-${role}`, role, accountType: 'PERSONAL', ...extra }) as never

const delegasiPan1 = { id: 'dg1', userId: 'delegasi-user', panitiaSafariDaerahId: 'pan1', unitId: 'unit1' }

beforeEach(() => {
  Object.values(m).forEach((fn) => fn.mockReset())
  m.auditCreate.mockResolvedValue({ id: 'audit1' })
  m.titikMukimCreate.mockResolvedValue({ id: 'tm1' })
  m.titikMukimUpdateMany.mockResolvedValue({ count: 1 })
  m.titikMukimFindUniqueOrThrow.mockResolvedValue({ id: 'tm1' })
  m.mediatorCreate.mockResolvedValue({ id: 'med1' })
  m.laporanSidakCreate.mockResolvedValue({ id: 'sid1' })
  m.laporanSidakFindMany.mockResolvedValue([])
  m.laporanSidakCount.mockResolvedValue(0)
  m.delegasiMediatorCreate.mockResolvedValue({ id: 'lm1' })
  m.delegasiMediatorFindMany.mockResolvedValue([])
  m.delegasiBasecampCreate.mockResolvedValue({ id: 'lb1' })
  m.mediatorFindUnique.mockResolvedValue({ id: 'med1' })
  m.basecampFindUnique.mockResolvedValue({ id: 'bc1' })
})

const inputTitik = { nama: 'Titik Satu', alamat: 'Jl. Satu', provinsi: 'Jawa Timur', kabupaten: 'Surabaya', kecamatan: 'Gubeng', desa: 'Gubeng' }

describe('titik mukim (service)', () => {
  it('panitia: unit dipaksa dari tautan UserPanitia, audit ditulis', async () => {
    m.userPanitiaFindUnique.mockResolvedValue({ panitiaSafariDaerahId: 'pan1' })
    m.panitiaFindUnique.mockResolvedValue({ unitId: 'unit1' })
    await createTitikMukimRecord(inputTitik, aktor('PANITIA_SAFARI_DAERAH'))
    expect(m.titikMukimCreate.mock.calls[0]?.[0].data).toMatchObject({ unitId: 'unit1' })
    expect(m.auditCreate.mock.calls[0]?.[0].data).toMatchObject({ action: 'TITIK_MUKIM_CREATED', entity: 'TitikMukim' })
  })

  it('panitia tanpa tautan/unit -> FORBIDDEN, tidak membuat', async () => {
    m.userPanitiaFindUnique.mockResolvedValue(null)
    await expect(createTitikMukimRecord(inputTitik, aktor('PANITIA_SAFARI_DAERAH'))).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(m.titikMukimCreate).not.toHaveBeenCalled()
  })

  it('delegasi tidak boleh membuat titik', async () => {
    await expect(createTitikMukimRecord(inputTitik, aktor('DELEGASI_SAFARI_DAERAH', { organisasiId: 'unit1' })))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(m.titikMukimCreate).not.toHaveBeenCalled()
  })

  it('update oleh panitia unit lain ditolak; pengelola boleh', async () => {
    m.titikMukimFindUnique.mockResolvedValue({ id: 'tm1', unitId: 'unit2' })
    await expect(updateTitikMukimRecord('tm1', { nama: 'Baru' }, aktor('PW', { organisasiId: 'unit1' })))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    await updateTitikMukimRecord('tm1', { nama: 'Baru' }, aktor('OWNER'))
    expect(m.titikMukimUpdateMany.mock.calls.at(-1)?.[0].where).toEqual({ id: 'tm1' })
    expect(m.auditCreate.mock.calls.at(-1)?.[0].data).toMatchObject({ action: 'TITIK_MUKIM_UPDATED' })
  })

  it('update tidak ditemukan -> NOT_FOUND', async () => {
    m.titikMukimFindUnique.mockResolvedValue(null)
    await expect(updateTitikMukimRecord('tidak-ada', { nama: 'Baru' }, aktor('OWNER'))).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('mediator (service)', () => {
  const input = { nama: 'Pak Mediator', noHp: '0812', kecamatan: 'Gubeng', kabupaten: 'Surabaya', provinsi: 'Jawa Timur' }

  it('delegasi tidak boleh membuat mediator', async () => {
    await expect(createMediatorRecord(input, aktor('DELEGASI_SAFARI_DAERAH'))).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(m.mediatorCreate).not.toHaveBeenCalled()
  })

  it('panitia boleh membuat mediator dengan audit', async () => {
    await createMediatorRecord(input, aktor('PANITIA_SAFARI_DAERAH'))
    expect(m.mediatorCreate).toHaveBeenCalledOnce()
    expect(m.auditCreate.mock.calls[0]?.[0].data).toMatchObject({ action: 'MEDIATOR_CREATED', entity: 'Mediator' })
  })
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

describe('tautan delegasi (service)', () => {
  const inputMediator = { delegasiId: 'dg1', mediatorId: 'med1', tanggal: '2026-02-20' }

  it('createDelegasiMediator oleh panitia pemilik berhasil + audit', async () => {
    m.delegasiFindUnique.mockResolvedValue(delegasiPan1)
    m.userPanitiaFindUnique.mockResolvedValue({ panitiaSafariDaerahId: 'pan1' })
    await createDelegasiMediatorRecord(inputMediator, aktor('PANITIA_SAFARI_DAERAH'))
    expect(m.delegasiMediatorCreate).toHaveBeenCalledOnce()
    expect(m.auditCreate.mock.calls[0]?.[0].data).toMatchObject({ action: 'DELEGASI_MEDIATOR_CREATED', entity: 'DelegasiMediator' })
  })

  it('createDelegasiMediator oleh panitia lain ditolak', async () => {
    m.delegasiFindUnique.mockResolvedValue(delegasiPan1)
    m.userPanitiaFindUnique.mockResolvedValue({ panitiaSafariDaerahId: 'pan2' })
    await expect(createDelegasiMediatorRecord(inputMediator, aktor('PANITIA_SAFARI_DAERAH')))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(m.delegasiMediatorCreate).not.toHaveBeenCalled()
  })

  it('delegasi sendiri tidak boleh membuat tautannya', async () => {
    m.delegasiFindUnique.mockResolvedValue(delegasiPan1)
    m.userPanitiaFindUnique.mockResolvedValue(null)
    await expect(createDelegasiMediatorRecord(inputMediator, aktor('DELEGASI_SAFARI_DAERAH', { userId: 'delegasi-user' })))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('createDelegasiBasecamp: input kosong ditolak Zod sebelum DB', async () => {
    await expect(createDelegasiBasecampRecord(
      { delegasiId: 'dg1', basecampId: '', tanggalMasuk: '2026-02-20' },
      aktor('OWNER'),
    )).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    expect(m.delegasiBasecampCreate).not.toHaveBeenCalled()
  })

  it('list tautan: delegasi sendiri boleh, delegasi lain ditolak', async () => {
    m.delegasiFindUnique.mockResolvedValue(delegasiPan1)
    m.userPanitiaFindUnique.mockResolvedValue(null)
    await expect(listDelegasiMediatorByDelegasi('dg1', aktor('DELEGASI_SAFARI_DAERAH', { userId: 'delegasi-user' })))
      .resolves.toEqual([])
    await expect(listDelegasiMediatorByDelegasi('dg1', aktor('DELEGASI_SAFARI_DAERAH', { userId: 'orang-lain' })))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})
