import { describe, it, expect, beforeEach, vi } from 'vitest'
import { gantiSandiAction } from './ganti-sandi.action'
import { getSession } from '@/lib/auth'
import { ubahSandiSendiri } from '@/modules/authentication/application/change-password'

vi.mock('@/lib/auth', () => ({ getSession: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue(new Headers()) }))
vi.mock('@/modules/authentication/application/change-password', () => ({ ubahSandiSendiri: vi.fn() }))

function form(extra: Record<string, string> = {}) {
  const fd = new FormData()
  fd.append('sandiLama', 'lama-sandi-123')
  fd.append('sandiBaru', 'baru-sandi-123')
  fd.append('konfirmasi', 'baru-sandi-123')
  for (const [k, v] of Object.entries(extra)) fd.append(k, v)
  return fd
}

describe('gantiSandiAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(ubahSandiSendiri).mockReset()
  })

  it('tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await gantiSandiAction(form())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
    expect(vi.mocked(ubahSandiSendiri)).not.toHaveBeenCalled()
  })

  it('konfirmasi tidak sama ditolak oleh Zod', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1' } } as never)
    const r = await gantiSandiAction(form({ konfirmasi: 'beda-12345' }))
    expect(r.success).toBe(false)
    expect(r.errors?.konfirmasi).toBeTruthy()
  })

  it('sandi baru kurang dari 8 karakter ditolak', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1' } } as never)
    const r = await gantiSandiAction(form({ sandiBaru: 'pendek', konfirmasi: 'pendek' }))
    expect(r.success).toBe(false)
    expect(r.errors?.sandiBaru).toBeTruthy()
  })

  it('sukses: use case dipanggil dengan sandi lama/baru', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1' } } as never)
    vi.mocked(ubahSandiSendiri).mockResolvedValue(undefined as never)
    const r = await gantiSandiAction(form())
    expect(r.success).toBe(true)
    expect(vi.mocked(ubahSandiSendiri)).toHaveBeenCalledWith(expect.objectContaining({
      userId: 'u1',
      currentPassword: 'lama-sandi-123',
      newPassword: 'baru-sandi-123',
    }))
  })
})
