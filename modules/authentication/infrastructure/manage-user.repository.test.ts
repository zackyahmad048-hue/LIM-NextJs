import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  userUpdate: vi.fn(),
  auditCreate: vi.fn(),
}))

vi.mock('@/lib/prisma', () => ({
  prisma: {
    $transaction: async (cb: (tx: unknown) => Promise<unknown>) =>
      cb({
        user: { update: mocks.userUpdate },
        auditLog: { create: mocks.auditCreate },
      }),
  },
}))

import { ApiError } from '@/lib/api/errors'
import { updateUserBasic } from './manage-user.repository'

describe('updateUserBasic', () => {
  beforeEach(() => {
    mocks.userUpdate.mockReset()
    mocks.auditCreate.mockReset().mockResolvedValue({ id: 'audit1' })
  })

  it('email unik P2002 diubah menjadi ApiError CONFLICT', async () => {
    mocks.userUpdate.mockRejectedValue({ code: 'P2002', meta: { target: ['email'] } })

    await expect(
      updateUserBasic('owner1', 'u1', { name: 'Ahmad', email: 'dipakai@contoh.test' }, { name: 'Ahmad', email: 'lama@contoh.test' }),
    ).rejects.toMatchObject({ code: 'CONFLICT', message: 'Email sudah dipakai akun lain' })
    expect(mocks.auditCreate).not.toHaveBeenCalled()
  })

  it('email sama milik sendiri boleh', async () => {
    mocks.userUpdate.mockResolvedValue({ id: 'u1', name: 'Ahmad', email: 'sendiri@contoh.test' })

    const result = await updateUserBasic(
      'owner1',
      'u1',
      { name: 'Ahmad', email: 'sendiri@contoh.test' },
      { name: 'Ahmad', email: 'sendiri@contoh.test' },
    )

    expect(result).toMatchObject({ id: 'u1', email: 'sendiri@contoh.test' })
    expect(mocks.auditCreate).toHaveBeenCalledOnce()
  })

  it('error lain diteruskan tanpa dipalsukan jadi CONFLICT', async () => {
    mocks.userUpdate.mockRejectedValue(new Error('db down'))

    await expect(
      updateUserBasic('owner1', 'u1', { name: 'Ahmad', email: 'a@contoh.test' }, { name: 'Ahmad', email: 'a@contoh.test' }),
    ).rejects.toBeInstanceOf(Error)
    await expect(
      updateUserBasic('owner1', 'u1', { name: 'Ahmad', email: 'a@contoh.test' }, { name: 'Ahmad', email: 'a@contoh.test' }),
    ).rejects.not.toBeInstanceOf(ApiError)
  })
})
