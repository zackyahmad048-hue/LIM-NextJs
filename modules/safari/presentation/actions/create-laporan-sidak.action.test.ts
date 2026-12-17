import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createLaporanSidakAction } from './create-laporan-sidak.action'
import { getSession, authorizePage } from '@/lib/auth'
import { createLaporanSidakRecord } from '@/modules/safari/application/safari-operations'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/safari-operations', () => ({
  createLaporanSidakRecord: vi.fn(),
}))

function formSidak() {
  const fd = new FormData()
  fd.append('delegasiId', 'dg1')
  fd.append('tanggalSidak', '2026-02-20')
  fd.append('kondisiKegiatan', 'Kegiatan lancar')
  fd.append('kondisiDelegasi', 'Sehat')
  return fd
}

describe('createLaporanSidakAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(createLaporanSidakRecord).mockReset()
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
