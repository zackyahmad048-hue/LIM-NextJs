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
const recordAuditMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined))
vi.mock('@/modules/safari/infrastructure/prisma-laporan-safari.repository', () => ({
  PrismaLaporanSafariRepository: class {
    recordAudit = recordAuditMock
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
    expect(recordAuditMock).toHaveBeenCalledWith(expect.objectContaining({ action: 'ACCESS_DENIED' }))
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

import { sendLaporanSafariAction } from './send-laporan-safari.action'
import { kirimLaporan } from '@/modules/safari/application/laporan-safari'

describe('sendLaporanSafariAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(kirimLaporan).mockReset()
  })

  function sendForm() {
    const fd = new FormData()
    fd.append('jenis', 'II')
    fd.append('id', 'lap1')
    return fd
  }

  it('tanpa sesi -> UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await sendLaporanSafariAction(sendForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('role tanpa izin modul -> FORBIDDEN, use case tidak dipanggil', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await sendLaporanSafariAction(sendForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(kirimLaporan)).not.toHaveBeenCalled()
  })

  it('panitia sah -> sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'panitia-user', role: 'PANITIA_SAFARI_DAERAH' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(kirimLaporan).mockResolvedValue(row as never)
    const r = await sendLaporanSafariAction(sendForm())
    expect(r.success).toBe(true)
  })
})

describe('deleteLaporanSafariSentAction (tambahan)', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset()
    vi.mocked(authorizePage).mockReset()
    vi.mocked(hapusTerkirim).mockReset()
  })

  function sentForm(alasan = 'salah kirim periode laporan') {
    const fd = new FormData()
    fd.append('jenis', 'II')
    fd.append('id', 'lap1')
    fd.append('alasan', alasan)
    return fd
  }

  it('tanpa sesi -> UNAUTHORIZED', async () => {
    vi.mocked(getSession).mockResolvedValue(null as never)
    const r = await deleteLaporanSafariSentAction(sentForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('UNAUTHORIZED')
  })

  it('role tanpa izin modul -> FORBIDDEN', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'u1', role: 'GURU_BANTU' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: false } as never)
    const r = await deleteLaporanSafariSentAction(sentForm())
    expect(r.success).toBe(false)
    expect(r.code).toBe('FORBIDDEN')
    expect(vi.mocked(hapusTerkirim)).not.toHaveBeenCalled()
  })

  it('ADMIN_SEKRETARIAT -> sukses', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'sekretariat', role: 'ADMIN_SEKRETARIAT' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    vi.mocked(hapusTerkirim).mockResolvedValue({ id: 'lap1' } as never)
    const r = await deleteLaporanSafariSentAction(sentForm())
    expect(r.success).toBe(true)
    expect(vi.mocked(hapusTerkirim)).toHaveBeenCalledOnce()
  })

  it('alasan < 10 karakter -> error validasi, use case tidak dipanggil', async () => {
    vi.mocked(getSession).mockResolvedValue({ user: { id: 'owner', role: 'OWNER' } } as never)
    vi.mocked(authorizePage).mockResolvedValue({ allowed: true } as never)
    const r = await deleteLaporanSafariSentAction(sentForm('salah'))
    expect(r.success).toBe(false)
    expect(vi.mocked(hapusTerkirim)).not.toHaveBeenCalled()
  })
})
