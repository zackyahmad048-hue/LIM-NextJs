import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createDelegasiDenganAkunAction } from './create-delegasi.action'
import { getSession, authorizePage } from '@/lib/auth'
import { buatDelegasiDenganAkun } from '@/modules/safari/application/delegasi-safari'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/delegasi-safari', () => ({
  buatDelegasiDenganAkun: vi.fn(),
}))
vi.mock('@/modules/safari/infrastructure/prisma-delegasi.repository', () => ({
  PrismaDelegasiRepository: class {},
}))

/** Profil delegasi wajib (ADR-019). */
const profil: Record<string, string> = {
  namaLengkap: 'Ahmad Fauzi',
  asalDaerah: 'Sidoarjo',
  jenisPondok: 'INDUK',
  himpunanPelajar: 'Himpunan Pelajar Surabaya',
  kamar: 'A1',
  kelas: "Ma'had Aly Semester IV" as const,
  titikMukim: 'Rumah Pak RT',
  titikDakwah: 'Masjid Jami',
  dusun: 'Dusun 1',
  rtRw: 'RT 02 / RW 05',
  desaKelurahan: 'Sukasari',
  kecamatan: 'Sukasari',
  kabupatenKota: 'Kota Bandung',
  namaMediator: 'Bapak Hendra',
}

function form(extra: Record<string, string> = {}) {
  const fd = new FormData()
  fd.append('email', 'delegasi@lim.or.id')
  fd.append('noHp', '08123456789')
  for (const [k, v] of Object.entries({ ...profil, ...extra })) fd.append(k, v)
  return fd
}

describe('createDelegasiDenganAkunAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(buatDelegasiDenganAkun).mockReset()
  })

  it('tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await createDelegasiDenganAkunAction(form())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('role tanpa izin modul ditolak FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await createDelegasiDenganAkunAction(form())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(buatDelegasiDenganAkun)).not.toHaveBeenCalled()
  })

  it('email tidak valid ditolak oleh Zod', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'OWNER' } } as never)
    const r = await createDelegasiDenganAkunAction(form({ email: 'bukan-email' }))
    expect(r.success).toBe(false)
    expect(r.errors?.email).toBeTruthy()
  })

  it('kolom profil wajib kosong ditolak per field dan use case tidak jalan', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    const r = await createDelegasiDenganAkunAction(form({ titikMukim: '   ', kabupatenKota: '' }))
    expect(r.success).toBe(false)
    expect(r.errors?.titikMukim).toEqual(['Titik mukim wajib diisi'])
    expect(r.errors?.kabupatenKota).toEqual(['Kabupaten/kota wajib diisi'])
    expect(vi.mocked(buatDelegasiDenganAkun)).not.toHaveBeenCalled()
  })

  it('sukses: role aktor PANITIA_SAFARI_DAERAH, hasil membawa kata sandi sementara sekali', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'pan1', role: 'PANITIA_SAFARI_DAERAH' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(buatDelegasiDenganAkun).mockResolvedValue({
      user: { id: 'u9', email: 'delegasi@lim.or.id' },
      delegasi: { id: 'd9' },
      temporaryPassword: 'rahasia123',
    } as never)
    const r = await createDelegasiDenganAkunAction(form())
    expect(r.success).toBe(true)
    expect(r.data).toEqual({ delegasiId: 'd9', email: 'delegasi@lim.or.id', temporaryPassword: 'rahasia123' })
    // Role akun tidak pernah berasal dari klien: use case tidak menerima field role sama sekali.
    const input = vi.mocked(buatDelegasiDenganAkun).mock.calls[0]?.[2] as Record<string, unknown>
    expect(input).not.toHaveProperty('role')
    expect(input.email).toBe('delegasi@lim.or.id')
  })
})
