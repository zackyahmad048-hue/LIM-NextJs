import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createTitikMukimAction } from './create-titik-mukim.action'
import { createLaporanSidakAction } from './create-laporan-sidak.action'
import { getSession, authorizePage } from '@/lib/auth'
import { createTitikMukimRecord, createLaporanSidakRecord } from '@/modules/safari/application/safari-operations'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/safari-operations', () => ({
  createTitikMukimRecord: vi.fn(),
  createLaporanSidakRecord: vi.fn(),
}))

function formTitik() {
  const fd = new FormData()
  fd.append('nama', 'Titik Satu')
  fd.append('alamat', 'Jl. Satu')
  fd.append('provinsi', 'Jawa Timur')
  fd.append('kabupaten', 'Surabaya')
  fd.append('kecamatan', 'Gubeng')
  fd.append('desa', 'Gubeng')
  return fd
}

function formSidak() {
  const fd = new FormData()
  fd.append('delegasiId', 'dg1')
  fd.append('tanggalSidak', '2026-02-20')
  fd.append('kondisiKegiatan', 'Kegiatan lancar')
  fd.append('kondisiDelegasi', 'Sehat')
  return fd
}

describe('createTitikMukimAction + createLaporanSidakAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(createTitikMukimRecord).mockReset()
    vi.mocked(createLaporanSidakRecord).mockReset()
  })

  it('titik: tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await createTitikMukimAction(formTitik())
    expect(r).toMatchObject({ success: false, code: 'UNAUTHORIZED' })
    expect(vi.mocked(createTitikMukimRecord)).not.toHaveBeenCalled()
  })

  it('titik: role tanpa izin modul ditolak FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await createTitikMukimAction(formTitik())
    expect(r).toMatchObject({ success: false, code: 'FORBIDDEN' })
    expect(vi.mocked(createTitikMukimRecord)).not.toHaveBeenCalled()
  })

  it('titik: sukses meneruskan input tervalidasi ke use case', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(createTitikMukimRecord).mockResolvedValue({ id: 'tm1' } as never)
    const r = await createTitikMukimAction(formTitik())
    expect(r.success).toBe(true)
    expect(vi.mocked(createTitikMukimRecord).mock.calls[0]?.[0]).toMatchObject({ nama: 'Titik Satu', kabupaten: 'Surabaya' })
  })

  it('sidak: tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await createLaporanSidakAction(formSidak())
    expect(r).toMatchObject({ success: false, code: 'UNAUTHORIZED' })
    expect(vi.mocked(createLaporanSidakRecord)).not.toHaveBeenCalled()
  })

  it('sidak: sukses meneruskan input tervalidasi ke use case', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'PW' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(createLaporanSidakRecord).mockResolvedValue({ id: 'sid1' } as never)
    const r = await createLaporanSidakAction(formSidak())
    expect(r.success).toBe(true)
    expect(vi.mocked(createLaporanSidakRecord).mock.calls[0]?.[0]).toMatchObject({ delegasiId: 'dg1', kondisiKegiatan: 'Kegiatan lancar' })
  })
})
