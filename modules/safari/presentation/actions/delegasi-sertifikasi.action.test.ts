import { describe, it, expect, beforeEach, vi } from 'vitest'
import { redirect } from 'next/navigation'
import { updateDelegasiAction } from './update-delegasi.action'
import { getSession, authorizePage } from '@/lib/auth'
import { updateDelegasiSafari } from '@/modules/safari/application/delegasi-safari'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('next/navigation', () => ({ redirect: vi.fn() }))
vi.mock('@/modules/safari/application/delegasi-safari', () => ({
  updateDelegasiSafari: vi.fn(),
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
  titikMukim: 'Rumah Pak RT',
  titikDakwah: 'Masjid Jami',
  dusun: 'Dusun 1',
  rtRw: 'RT 02 / RW 05',
  desaKelurahan: 'Sukasari',
  kecamatan: 'Sukasari',
  kabupatenKota: 'Kota Bandung',
  namaMediator: 'Bapak Hendra',
}

function formUpdate(extra?: Record<string, string>) {
  const fd = new FormData()
  fd.append('id', 'd1')
  for (const [k, v] of Object.entries({ ...profil, ...(extra ?? {}) })) fd.append(k, v)
  return fd
}

describe('updateDelegasiAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(updateDelegasiSafari).mockReset()
    vi.mocked(redirect).mockReset()
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(updateDelegasiSafari).mockResolvedValue({ id: 'd1' } as never)
  })

  it('checkbox tidak dicentang (hidden false) berarti false', async () => {
    const r = await updateDelegasiAction(formUpdate({ sertifikasiAlQuran: 'false' }))
    expect(r.success).toBe(true)
    expect(vi.mocked(updateDelegasiSafari).mock.calls[0]?.[3]).toMatchObject({ sertifikasiAlQuran: false })
  })

  it('checkbox tercentang berarti true', async () => {
    const r = await updateDelegasiAction(formUpdate({ sertifikasiAlQuran: 'true' }))
    expect(r.success).toBe(true)
    expect(vi.mocked(updateDelegasiSafari).mock.calls[0]?.[3]).toMatchObject({ sertifikasiAlQuran: true })
  })

  it('kolom profil wajib kosong ditolak per field', async () => {
    const r = await updateDelegasiAction(formUpdate({ kecamatan: '  ' }))
    expect(r.success).toBe(false)
    expect(r.errors?.kecamatan).toEqual(['Kecamatan wajib diisi'])
    expect(vi.mocked(updateDelegasiSafari)).not.toHaveBeenCalled()
  })

  it('sukses -> kembali ke daftar dengan filter + halaman yang sama', async () => {
    const r = await updateDelegasiAction(formUpdate({ kembali: 'q=ahmad&page=2&status=aktif' }))
    expect(r.success).toBe(true)
    expect(vi.mocked(redirect)).toHaveBeenCalledWith('/dashboard/safari/delegasi?q=ahmad&page=2&status=aktif')
  })

  it('sukses tanpa filter -> kembali ke daftar tanpa query', async () => {
    await updateDelegasiAction(formUpdate())
    expect(vi.mocked(redirect)).toHaveBeenCalledWith('/dashboard/safari/delegasi')
  })

  it('kembali di luar halaman delegasi tidak dipakai (bukan open redirect)', async () => {
    await updateDelegasiAction(formUpdate({ kembali: 'https://evil.example/x' }))
    expect(vi.mocked(redirect)).toHaveBeenCalledWith('/dashboard/safari/delegasi')
  })

  it('gagal validasi -> tidak redirect', async () => {
    await updateDelegasiAction(formUpdate({ kecamatan: '  ', kembali: 'page=2' }))
    expect(vi.mocked(redirect)).not.toHaveBeenCalled()
  })

  it('kembali tidak ikut terkirim ke use case (bukan argumen Prisma)', async () => {
    await updateDelegasiAction(formUpdate({ kembali: 'page=2' }))
    expect(vi.mocked(updateDelegasiSafari).mock.calls[0]?.[3]).not.toHaveProperty('kembali')
  })
})
