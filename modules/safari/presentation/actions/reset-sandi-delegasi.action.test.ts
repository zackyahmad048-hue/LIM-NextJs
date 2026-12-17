import { describe, it, expect, beforeEach, vi } from 'vitest'
import { resetSandiDelegasiAction } from './reset-sandi-delegasi.action'
import { getSession, authorizePage } from '@/lib/auth'
import { resetSandiDelegasi } from '@/modules/safari/application/delegasi-safari'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/delegasi-safari', () => ({
  createDelegasiSafari: vi.fn(),
  buatDelegasiDenganAkun: vi.fn(),
  resetSandiDelegasi: vi.fn(),
}))
vi.mock('@/modules/safari/infrastructure/prisma-delegasi.repository', () => ({
  PrismaDelegasiRepository: class {},
}))

function form() {
  const fd = new FormData()
  fd.append('id', 'd1')
  return fd
}

describe('resetSandiDelegasiAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(resetSandiDelegasi).mockReset()
  })

  it('tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await resetSandiDelegasiAction(form())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('role tanpa izin modul ditolak FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await resetSandiDelegasiAction(form())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(resetSandiDelegasi)).not.toHaveBeenCalled()
  })

  it('sukses: sandi baru ada di data sekali untuk ditampilkan', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'pan1', role: 'PANITIA_SAFARI_DAERAH' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(resetSandiDelegasi).mockResolvedValue({ email: 'd1@lim.or.id', temporaryPassword: 'baru-rahasia' } as never)
    const r = await resetSandiDelegasiAction(form())
    expect(r.success).toBe(true)
    expect(r.data).toEqual({ delegasiId: 'd1', email: 'd1@lim.or.id', temporaryPassword: 'baru-rahasia' })
  })
})
