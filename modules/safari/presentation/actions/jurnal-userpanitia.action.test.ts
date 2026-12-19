import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createJurnalAction } from './create-jurnal.action'
import { deleteJurnalAction } from './delete-jurnal.action'
import { linkUserPanitiaAction } from './link-user-panitia.action'
import { FIELD_YA_TIDAK } from './parse-jurnal-fields'
import { getSession, authorizePage } from '@/lib/auth'
import { kirimJurnal, hapusJurnal } from '@/modules/safari/application/jurnal-safari'
import { tautkanAkunKePanitia } from '@/modules/safari/application/user-panitia'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/jurnal-safari', () => ({
  kirimJurnal: vi.fn(),
  perbaikiJurnal: vi.fn(),
  hapusJurnal: vi.fn(),
  listJurnal: vi.fn(),
  getJurnal: vi.fn(),
  daftarBelumMengisi: vi.fn(),
}))
vi.mock('@/modules/safari/application/user-panitia', () => ({
  tautkanAkunKePanitia: vi.fn(),
  lepasTautanAkun: vi.fn(),
  listTautanAkun: vi.fn(),
}))
const recordAuditMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined))
vi.mock('@/modules/safari/infrastructure/prisma-jurnal-safari.repository', () => ({
  PrismaJurnalSafariRepository: class { recordAudit = recordAuditMock },
}))
vi.mock('@/modules/safari/infrastructure/prisma-user-panitia.repository', () => ({
  PrismaUserPanitiaRepository: class { recordAudit = recordAuditMock },
}))

function jurnalForm() {
  const fd = new FormData()
  fd.append('delegasiId', 'd1')
  fd.append('tanggal', '2026-02-20')
  // Semua pertanyaan ya/tidak dijawab lebih dulu; D18 menolak yang absen.
  for (const nama of FIELD_YA_TIDAK) fd.append(nama, 'false')
  fd.append('kultumDilaksanakan', 'on')
  fd.append('kultumIsi', 'Kultum subuh')
  fd.append('kendalaCatatan', '-')
  fd.append('catatanUmum', 'Catatan harian')
  return fd
}

describe('createJurnalAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(kirimJurnal).mockReset()
  })

  it('tanpa sesi -> UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await createJurnalAction(jurnalForm())
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('tanpa izin modul -> FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await createJurnalAction(jurnalForm())
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(kirimJurnal)).not.toHaveBeenCalled()
  })

  it('pertanyaan ya/tidak yang belum dijawab -> gagal, error di field itu (D18)', async () => {
    const fd = new FormData()
    fd.append('delegasiId', 'd1')
    fd.append('tanggal', '2026-02-20')
    fd.append('kendalaCatatan', '-')
    fd.append('catatanUmum', 'Catatan harian')
    const r = await createJurnalAction(fd)
    expect(r.success).toBe(false)
    expect(r.errors?.imamSubuh).toContain('Pilih Ya atau Tidak')
    expect(vi.mocked(kirimJurnal)).not.toHaveBeenCalled()
  })

  it('delegasi sah -> sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u-d1', role: 'DELEGASI_SAFARI_DAERAH' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(kirimJurnal).mockResolvedValue({ id: 'j1' } as never)
    const r = await createJurnalAction(jurnalForm())
    expect(r.success).toBe(true)
  })
})

describe('deleteJurnalAction + linkUserPanitiaAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(hapusJurnal).mockReset()
    vi.mocked(tautkanAkunKePanitia).mockReset()
    recordAuditMock.mockClear()
  })

  function deleteForm() {
    const fd = new FormData()
    fd.append('id', 'j1')
    fd.append('alasan', 'salah tanggal jurnal')
    return fd
  }

  it('ABS hapus jurnal -> FORBIDDEN + ACCESS_DENIED tercatat', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'abs', role: 'ADMIN_BIDANG_SAFARI' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    const r = await deleteJurnalAction(deleteForm())
    expect(r.code).toBe('FORBIDDEN')
    expect(recordAuditMock).toHaveBeenCalledWith(expect.objectContaining({ action: 'ACCESS_DENIED' }))
    expect(vi.mocked(hapusJurnal)).not.toHaveBeenCalled()
  })

  it('OWNER hapus jurnal -> sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(hapusJurnal).mockResolvedValue({ id: 'j1' } as never)
    const r = await deleteJurnalAction(deleteForm())
    expect(r.success).toBe(true)
  })

  it('link oleh ABS -> FORBIDDEN di action', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'abs', role: 'ADMIN_BIDANG_SAFARI' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    const fd = new FormData()
    fd.append('userId', 'u-panitia')
    fd.append('panitiaSafariDaerahId', 'cjld2cjxh0000qzrmn831i7rn')
    const r = await linkUserPanitiaAction(fd)
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(tautkanAkunKePanitia)).not.toHaveBeenCalled()
  })

  it('link oleh OWNER -> sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(tautkanAkunKePanitia).mockResolvedValue({ id: 'up1' } as never)
    const fd = new FormData()
    fd.append('userId', 'u-panitia')
    fd.append('panitiaSafariDaerahId', 'cjld2cjxh0000qzrmn831i7rn')
    const r = await linkUserPanitiaAction(fd)
    expect(r.success).toBe(true)
  })
})
