import { describe, it, expect, beforeEach, vi } from 'vitest'
import { saveLaporanSafariAction } from './save-laporan-safari.action'
import { deleteLaporanSafariSentAction } from './delete-laporan-safari-sent.action'
import { getSession, authorizePage } from '@/lib/auth'
import { simpanDraft, hapusTerkirim } from '@/modules/safari/application/laporan-safari'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
  authorizePage: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/headers', () => ({ headers: vi.fn().mockResolvedValue({ get: () => null }) }))
vi.mock('@/modules/safari/application/laporan-safari', () => ({
  simpanDraft: vi.fn(),
  hapusTerkirim: vi.fn(),
  kirimLaporan: vi.fn(),
  hapusDraft: vi.fn(),
  listLaporan: vi.fn(),
  getLaporan: vi.fn(),
}))
vi.mock('@/modules/safari/infrastructure/prisma-laporan-safari.repository', () => ({
  PrismaLaporanSafariRepository: class {
    recordAudit = vi.fn().mockResolvedValue(undefined)
  },
}))

const row = { id: 'lap1', panitiaSafariDaerahId: 'pan1', periode: '1448H', status: 'DRAFT' }

function saveForm(extra: Record<string, string> = {}) {
  const fd = new FormData()
  fd.append('jenis', 'II')
  fd.append('periode', '1448H')
    for (const [k, v] of Object.entries(extra)) fd.append(k, v)
  return fd
}

describe('saveLaporanSafariAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(simpanDraft).mockReset()
  })

  it('tanpa sesi ditolak UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await saveLaporanSafariAction(saveForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('role tanpa izin modul ditolak FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await saveLaporanSafariAction(saveForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(simpanDraft)).not.toHaveBeenCalled()
  })

  it('panitia sah: use case dipanggil, sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'panitia-user', role: 'PANITIA_SAFARI_DAERAH' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(simpanDraft).mockResolvedValue(row as never)
    const r = await saveLaporanSafariAction(saveForm({ panitiaSafariDaerahId: 'cjld2cjxh0000qzrmn831i7rn' }))
    expect(r.success).toBe(true)
    expect(vi.mocked(simpanDraft)).toHaveBeenCalledOnce()
    const actor = vi.mocked(simpanDraft).mock.calls[0][1] as { isPanitiaManager: boolean; canDeleteSent: boolean }
    expect(actor.isPanitiaManager).toBe(false)
    expect(actor.canDeleteSent).toBe(false)
  })

  it('pengelola: actor manager terisi', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'mgr', role: 'ADMIN_BIDANG_SAFARI' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(simpanDraft).mockResolvedValue(row as never)
    const r = await saveLaporanSafariAction(saveForm({ panitiaSafariDaerahId: 'cjld2cjxh0000qzrmn831i7rn' }))
    expect(r.success).toBe(true)
    const actor = vi.mocked(simpanDraft).mock.calls[0][1] as { isPanitiaManager: boolean }
    expect(actor.isPanitiaManager).toBe(true)
  })
})

describe('deleteLaporanSafariSentAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(hapusTerkirim).mockReset()
  })

  function sentForm() {
    const fd = new FormData()
    fd.append('jenis', 'II')
    fd.append('id', 'lap1')
    fd.append('alasan', 'salah kirim periode laporan')
    return fd
  }

  it('ADMIN_BIDANG_SAFARI ditolak di action (re-check), use case tidak dipanggil', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'abs', role: 'ADMIN_BIDANG_SAFARI' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    const r = await deleteLaporanSafariSentAction(sentForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(hapusTerkirim)).not.toHaveBeenCalled()
  })

  it('OWNER boleh: use case dipanggil', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(hapusTerkirim).mockResolvedValue({ id: 'lap1' } as never)
    const r = await deleteLaporanSafariSentAction(sentForm())
    expect(r.success).toBe(true)
    expect(vi.mocked(hapusTerkirim)).toHaveBeenCalledOnce()
  })
})
