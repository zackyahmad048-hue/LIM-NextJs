import { describe, it, expect, beforeEach, vi } from 'vitest'

const txMocks = vi.hoisted(() => ({
  userUpdate: vi.fn(),
  accountUpdateMany: vi.fn(),
  sessionDeleteMany: vi.fn(),
  auditCreate: vi.fn(),
}))

vi.mock('@/lib/prisma', () => ({
  prisma: {
    $transaction: async (cb: (tx: unknown) => Promise<unknown>) =>
      cb({
        user: { update: txMocks.userUpdate },
        account: { updateMany: txMocks.accountUpdateMany },
        session: { deleteMany: txMocks.sessionDeleteMany },
        auditLog: { create: txMocks.auditCreate },
      }),
  },
}))

import { konversiDuplikat, PrismaDelegasiRepository } from './prisma-delegasi.repository'

describe('konversiDuplikat (P2002 -> ApiError CONFLICT)', () => {
  it('email user duplikat -> CONFLICT Email sudah terdaftar', () => {
    const e = konversiDuplikat({ code: 'P2002', meta: { target: 'User_email_key' } })
    expect(e).toMatchObject({ code: 'CONFLICT', message: 'Email sudah terdaftar' })
  })

  it('delegasi aktif duplikat (unique parsial userId) -> CONFLICT Akun sudah menjadi delegasi', () => {
    const e = konversiDuplikat({ code: 'P2002', meta: { target: 'DelegasiSafari_userId_aktif_key' } })
    expect(e).toMatchObject({ code: 'CONFLICT', message: 'Akun sudah menjadi delegasi' })
  })

  it('bukan P2002 -> null', () => {
    expect(konversiDuplikat(new Error('lain'))).toBeNull()
    expect(konversiDuplikat({ code: 'P2025' })).toBeNull()
  })
})

describe('resetSandiDelegasi (repo)', () => {
  const repo = new PrismaDelegasiRepository()
  const audit = { userId: 'aktor', action: 'DELEGASI_SANDI_RESET', metadata: { panitiaSafariDaerahId: 'pan1' } }

  beforeEach(() => {
    txMocks.userUpdate.mockReset().mockResolvedValue({ email: 'd1@lim.or.id' })
    txMocks.accountUpdateMany.mockReset()
    txMocks.sessionDeleteMany.mockReset().mockResolvedValue({ count: 2 })
    txMocks.auditCreate.mockReset().mockResolvedValue({ id: 'a1' })
  })

  it('account credential tidak ditemukan (count 0) -> NOT_FOUND dan transaksi batal (sesi/audit tidak disentuh)', async () => {
    txMocks.accountUpdateMany.mockResolvedValue({ count: 0 })
    await expect(repo.resetSandiDelegasi('u-tanpa-akun', 'd1', 'sandi-baru-123', audit))
      .rejects.toMatchObject({ code: 'NOT_FOUND', message: 'Akun login tidak ditemukan' })
    expect(txMocks.sessionDeleteMany).not.toHaveBeenCalled()
    expect(txMocks.auditCreate).not.toHaveBeenCalled()
  })

  it('sukses: sandi ter-hash tersimpan, sesi dicabut, audit ditulis, email dikembalikan', async () => {
    txMocks.accountUpdateMany.mockResolvedValue({ count: 1 })
    const hasil = await repo.resetSandiDelegasi('u1', 'd1', 'sandi-baru-123', audit)
    expect(hasil).toEqual({ email: 'd1@lim.or.id' })
    const dataArg = txMocks.accountUpdateMany.mock.calls[0]?.[0]?.data as { password: string }
    expect(dataArg.password).not.toBe('sandi-baru-123')
    expect(typeof dataArg.password).toBe('string')
    expect(txMocks.sessionDeleteMany).toHaveBeenCalledOnce()
    expect(txMocks.auditCreate).toHaveBeenCalledOnce()
  })
})
