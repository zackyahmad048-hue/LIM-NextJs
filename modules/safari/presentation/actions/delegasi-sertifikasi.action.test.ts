import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createDelegasiAction } from './create-delegasi.action'
import { updateDelegasiAction } from './update-delegasi.action'
import { getSession, authorizePage } from '@/lib/auth'
import { createDelegasiSafari, updateDelegasiSafari } from '@/modules/safari/application/delegasi-safari'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/delegasi-safari', () => ({
  createDelegasiSafari: vi.fn(),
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

function formCreate(extra?: Record<string, string>) {
  const fd = new FormData()
  fd.append('userId', 'u1')
  fd.append('noHp', '08123456789')
  for (const [k, v] of Object.entries({ ...profil, ...(extra ?? {}) })) fd.append(k, v)
  return fd
}

function formUpdate(extra?: Record<string, string>) {
  const fd = new FormData()
  fd.append('id', 'd1')
  for (const [k, v] of Object.entries({ ...profil, ...(extra ?? {}) })) fd.append(k, v)
  return fd
}

describe('createDelegasiAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(createDelegasiSafari).mockReset()
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(createDelegasiSafari).mockResolvedValue({ id: 'd1' } as never)
  })

  it('checkbox sertifikasi tercentang diteruskan sebagai true', async () => {
    const r = await createDelegasiAction(formCreate({ sertifikasiAlQuran: 'on' }))
    expect(r.success).toBe(true)
    expect(vi.mocked(createDelegasiSafari).mock.calls[0]?.[2]).toMatchObject({ sertifikasiAlQuran: true })
  })

  it('tanpa checkbox sertifikasi diteruskan sebagai false', async () => {
    const r = await createDelegasiAction(formCreate())
    expect(r.success).toBe(true)
    expect(vi.mocked(createDelegasiSafari).mock.calls[0]?.[2]).toMatchObject({ sertifikasiAlQuran: false })
  })

  it('select kosong tidak menggagalkan validasi', async () => {
    const r = await createDelegasiAction(formCreate({ jenisPondok: 'INDUK', panitiaSafariDaerahId: '', kategoriDelegasi: '' }))
    expect(r.success).toBe(true)
  })

  it('kolom profil wajib kosong ditolak per field', async () => {
    const r = await createDelegasiAction(formCreate({ namaMediator: '  ' }))
    expect(r.success).toBe(false)
    expect(r.errors?.namaMediator).toEqual(['Nama mediator wajib diisi'])
    expect(vi.mocked(createDelegasiSafari)).not.toHaveBeenCalled()
  })
})

describe('updateDelegasiAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(updateDelegasiSafari).mockReset()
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
})
