import { describe, it, expect, vi, beforeEach } from 'vitest'
import { z } from 'zod'

vi.mock('@/lib/api/auth', () => ({
  authenticateRequest: vi.fn(),
  requireAuth: vi.fn(),
  requireApiKeyPermission: vi.fn(),
  authorizeModulePermission: vi.fn().mockResolvedValue({ allowed: true, scope: 'global' }),
  getOrganizationalIdentity: vi.fn(),
}))

vi.mock('@/lib/api/rate-limit', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/api/rate-limit')>()
  return { ...actual, enforceRateLimit: vi.fn().mockResolvedValue(undefined), getClientIp: vi.fn().mockReturnValue('127.0.0.1') }
})

vi.mock('@/lib/api/idempotency', () => ({
  getIdempotencyKey: vi.fn().mockReturnValue(null),
  beginIdempotent: vi.fn().mockResolvedValue({ state: 'started' }),
  completeIdempotent: vi.fn().mockResolvedValue(undefined),
  abortIdempotent: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('@/modules/safari/application/safari-operations', () => ({
  listTitikMukim: vi.fn(),
  listTitikDakwah: vi.fn(),
  createTitikMukimRecord: vi.fn(),
  createTitikDakwahRecord: vi.fn(),
  listDelegasi: vi.fn(),
  getDelegasiById: vi.fn(),
  createDelegasiRecord: vi.fn(),
  listJurnal: vi.fn(),
  createJurnalRecord: vi.fn(),
  approveJurnalRecord: vi.fn(),
  listApprovalByDelegasi: vi.fn(),
  listLaporanSidak: vi.fn(),
  createLaporanSidakRecord: vi.fn(),
}))

import { GET as listTitikMukimGET, POST as createTitikMukimPOST } from './titik-mukim/route'
import { GET as listTitikDakwahGET, POST as createTitikDakwahPOST } from './titik-dakwah/route'
import { POST as createJurnalPOST } from './jurnal/route'
import { requireAuth } from '@/lib/api/auth'
import { listTitikMukim, createTitikMukimRecord, listTitikDakwah, createTitikDakwahRecord, createJurnalRecord } from '@/modules/safari/application/safari-operations'

const principal = {
  subject: { userId: 'u1', role: 'OWNER' as const, accountType: 'PERSONAL' as const, organisasiId: null, lembagaId: null },
  method: 'session' as const,
}
const asPrincipal = principal as unknown as Awaited<ReturnType<typeof requireAuth>>

const envelope = <T extends z.ZodTypeAny>(data: T) => z.object({ success: z.literal(true), data, meta: z.any().optional(), requestId: z.string().optional() })

describe('GET /api/v1/safari/titik-mukim (contract)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns paginated titik mukim DTOs', async () => {
    vi.mocked(requireAuth).mockResolvedValue(asPrincipal)
    vi.mocked(listTitikMukim).mockResolvedValue({
      items: [{ id: 't1', nama: 'Rumah Mediator', alamat: 'Jl. A', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'X', desa: 'Y', dusun: null, picNama: null, picNoHp: null, kapasitas: 4, createdAt: new Date('2026-01-01'), updatedAt: new Date('2026-01-01') } as never],
      total: 1,
    })
    const res = await listTitikMukimGET(new Request('http://localhost/api/v1/safari/titik-mukim?page=1&limit=20'))
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(envelope(z.array(z.object({ id: z.string(), nama: z.string(), provinsi: z.string() }))).safeParse(body).success).toBe(true)
  })
})

describe('POST /api/v1/safari/titik-mukim (contract)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('creates titik mukim and returns DTO', async () => {
    vi.mocked(requireAuth).mockResolvedValue(asPrincipal)
    vi.mocked(createTitikMukimRecord).mockResolvedValue({ id: 't2', nama: 'Rumah Mediator B', alamat: 'Alamat lengkap', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'Mojo', desa: 'Suko', dusun: null, picNama: null, picNoHp: null, kapasitas: 4, createdAt: new Date('2026-01-02'), updatedAt: new Date('2026-01-02') } as never)
    const req = new Request('http://localhost/api/v1/safari/titik-mukim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nama: 'Rumah Mediator B', alamat: 'Alamat lengkap', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'Mojo', desa: 'Suko' }) })
    const res = await createTitikMukimPOST(req)
    const body = await res.json()
    expect(res.status, JSON.stringify(body)).toBe(201)
    expect(body.success).toBe(true)
    expect(body.data.nama).toBe('Rumah Mediator B')
  })
})

describe('GET /api/v1/safari/titik-dakwah (contract)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns paginated titik dakwah DTOs', async () => {
    vi.mocked(requireAuth).mockResolvedValue(asPrincipal)
    vi.mocked(listTitikDakwah).mockResolvedValue({
      items: [{ id: 'td1', nama: 'Masjid Al-Akbar', alamat: 'Jl. Masjid', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'X', desa: 'Y', dusun: null, tipeDakwah: 'MASJID', picNama: null, picNoHp: null, titikMukimId: null, createdAt: new Date('2026-01-01'), updatedAt: new Date('2026-01-01') } as never],
      total: 1,
    })
    const res = await listTitikDakwahGET(new Request('http://localhost/api/v1/safari/titik-dakwah?page=1&limit=20'))
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(envelope(z.array(z.object({ id: z.string(), nama: z.string(), provinsi: z.string() }))).safeParse(body).success).toBe(true)
  })
})

describe('POST /api/v1/safari/titik-dakwah (contract)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('creates titik dakwah and returns DTO', async () => {
    vi.mocked(requireAuth).mockResolvedValue(asPrincipal)
    vi.mocked(createTitikDakwahRecord).mockResolvedValue({ id: 'td2', nama: 'Masjid Al-Akbar B', alamat: 'Alamat lengkap', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'Mojo', desa: 'Suko', dusun: null, tipeDakwah: 'MASJID', picNama: null, picNoHp: null, titikMukimId: null, createdAt: new Date('2026-01-02'), updatedAt: new Date('2026-01-02') } as never)
    const req = new Request('http://localhost/api/v1/safari/titik-dakwah', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nama: 'Masjid Al-Akbar B', alamat: 'Alamat lengkap', provinsi: 'Jatim', kabupaten: 'Kediri', kecamatan: 'Mojo', desa: 'Suko' }) })
    const res = await createTitikDakwahPOST(req)
    const body = await res.json()
    expect(res.status, JSON.stringify(body)).toBe(201)
    expect(body.success).toBe(true)
    expect(body.data.nama).toBe('Masjid Al-Akbar B')
  })
})

describe('POST /api/v1/safari/jurnal (contract)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('creates jurnal and returns DTO', async () => {
    vi.mocked(requireAuth).mockResolvedValue({ ...principal, subject: { ...principal.subject, role: 'DELEGASI_SAFARI_DAERAH' } } as unknown as Awaited<ReturnType<typeof requireAuth>>)
    vi.mocked(createJurnalRecord).mockResolvedValue({ id: 'j1', delegasiId: 'd1', tanggal: new Date('2026-03-01'), kultumDilaksanakan: false, muasyarohDilaksanakan: false, imamSubuh: false, imamDzuhur: false, imamAshar: false, imamMaghrib: false, imamIsya: false, imamTarawihDilaksanakan: false, mengajarTpqDilaksanakan: false, ngajiKupingDilaksanakan: false, kuliahSubuhDilaksanakan: false, ziarahMakamDilaksanakan: false, baktiSosialDilaksanakan: false, adaKendala: false, kultumIsi: null, kultumCatatan: null, muasyarohCatatan: null, pelajaranTpq: null, ngajiKupingMateri: null, kulsubIsi: null, kulsubCatatan: null, ziarahCatatan: null, baktiSosialCatatan: null, kegiatanPositifLain: null, kendalaCatatan: null, catatanUmum: null, kultumJumlahJamaah: null, jumlahSantriTpq: null, kulsubJumlahJamaah: null, createdById: null, deletedAt: null, createdAt: new Date('2026-03-01'), updatedAt: new Date('2026-03-01') } as never)
    const req = new Request('http://localhost/api/v1/safari/jurnal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ delegasiId: 'd1', tanggal: '2026-03-01T00:00:00.000Z', kultumDilaksanakan: true, kultumIsi: 'Ceramah tarawih', kultumJumlahJamaah: 100 }) })
    const res = await createJurnalPOST(req)
    expect(res.status).toBe(201)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(body.data.delegasiId).toBe('d1')
  })
})