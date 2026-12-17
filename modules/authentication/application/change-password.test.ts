import { describe, it, expect, beforeEach, vi } from 'vitest'

const urutan = vi.hoisted(() => [] as string[])
const verifyPasswordMock = vi.hoisted(() => vi.fn())
const changePasswordMock = vi.hoisted(() => vi.fn())
const clearFlagMock = vi.hoisted(() => vi.fn())

vi.mock('@/lib/auth', () => ({
  auth: {
    api: {
      verifyPassword: (...args: unknown[]) => { urutan.push('verify'); return verifyPasswordMock(...args) },
      changePassword: (...args: unknown[]) => { urutan.push('change'); return changePasswordMock(...args) },
    },
  },
}))
vi.mock('../infrastructure/user.repository', () => ({
  clearMustChangePassword: (...args: unknown[]) => { urutan.push('clear'); return clearFlagMock(...args) },
}))

import { ubahSandiSendiri } from './change-password'

const headers = new Headers()
const input = { userId: 'u1', currentPassword: 'lama-sandi-123', newPassword: 'baru-sandi-123', headers }

describe('ubahSandiSendiri (urutan verify -> flag -> change)', () => {
  beforeEach(() => {
    urutan.length = 0
    verifyPasswordMock.mockReset().mockResolvedValue(true)
    changePasswordMock.mockReset().mockResolvedValue(undefined)
    clearFlagMock.mockReset().mockResolvedValue({ id: 'u1' })
  })

  it('sukses: verify, lalu flag mati, lalu sandi diganti', async () => {
    await ubahSandiSendiri(input)
    expect(urutan).toEqual(['verify', 'clear', 'change'])
    expect(clearFlagMock).toHaveBeenCalledWith('u1')
    expect(changePasswordMock).toHaveBeenCalledWith({
      body: { currentPassword: 'lama-sandi-123', newPassword: 'baru-sandi-123' },
      headers,
    })
  })

  it('sandi lama salah: verify gagal -> flag tidak berubah, changePassword tidak dipanggil', async () => {
    verifyPasswordMock.mockRejectedValue(new Error('INVALID_PASSWORD'))
    await expect(ubahSandiSendiri(input)).rejects.toThrow('INVALID_PASSWORD')
    expect(urutan).toEqual(['verify'])
    expect(clearFlagMock).not.toHaveBeenCalled()
    expect(changePasswordMock).not.toHaveBeenCalled()
  })

  it('flag gagal dimatikan: changePassword tidak dipanggil (tidak ada perubahan sandi)', async () => {
    clearFlagMock.mockRejectedValue(new Error('db mati'))
    await expect(ubahSandiSendiri(input)).rejects.toThrow('db mati')
    expect(urutan).toEqual(['verify', 'clear'])
    expect(changePasswordMock).not.toHaveBeenCalled()
  })

  it('changePassword gagal setelah flag mati: error diteruskan, user tidak terkunci (sandi lama tetap berlaku)', async () => {
    changePasswordMock.mockRejectedValue(new Error('transient'))
    await expect(ubahSandiSendiri(input)).rejects.toThrow('transient')
    expect(urutan).toEqual(['verify', 'clear', 'change'])
  })
})
