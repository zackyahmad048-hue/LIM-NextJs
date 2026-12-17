import { describe, it, expect, vi, beforeEach } from 'vitest'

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
  createTitikDakwahRecord: vi.fn(),
  listDelegasi: vi.fn(),
  getDelegasiById: vi.fn(),
  createDelegasiRecord: vi.fn(),
  listJurnal: vi.fn(),
  createJurnalRecord: vi.fn(),
  listLaporanSidak: vi.fn(),
  createLaporanSidakRecord: vi.fn(),
}))

import { POST as createJurnalPOST } from './jurnal/route'
import { requireAuth } from '@/lib/api/auth'
import { createJurnalRecord } from '@/modules/safari/application/safari-operations'

const principal = {
  subject: { userId: 'u1', role: 'OWNER' as const, accountType: 'PERSONAL' as const, organisasiId: null, lembagaId: null },
  method: 'session' as const,
}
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