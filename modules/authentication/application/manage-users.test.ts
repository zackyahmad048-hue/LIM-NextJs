import { beforeEach, describe, expect, it, vi } from 'vitest'

const repo = vi.hoisted(() => ({
  getUserForManage: vi.fn(),
  hasActiveBlockingLinks: vi.fn(),
  updateUserBasic: vi.fn(),
  updateUserRoleAndUnit: vi.fn(),
  setUserNonaktif: vi.fn(),
  resetUserPassword: vi.fn(),
  softDeleteUser: vi.fn(),
}))

vi.mock('../infrastructure/manage-user.repository', () => repo)

import { updateUserSchema } from '../domain/manage-user.schema'
import {
  deactivateUser,
  resetUserPassword,
  softDeleteUser,
  updateUserAccount,
  updateUserRoleAndUnit,
} from './manage-users'

const ownerId = 'owner1'
const target = {
  id: 'user1',
  name: 'Ahmad',
  email: 'ahmad@contoh.test',
  role: 'PC' as const,
  accountType: 'ORGANIZATIONAL' as const,
  deletedAt: null,
  nonaktifAt: null,
  organizationalAccount: { unitId: 'unit1' },
}

describe('manajemen akun OWNER', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    repo.getUserForManage.mockResolvedValue(target)
    repo.hasActiveBlockingLinks.mockResolvedValue([])
    repo.updateUserBasic.mockResolvedValue({ id: target.id })
    repo.updateUserRoleAndUnit.mockResolvedValue({ id: target.id })
    repo.setUserNonaktif.mockResolvedValue({ id: target.id })
    repo.resetUserPassword.mockResolvedValue(undefined)
    repo.softDeleteUser.mockResolvedValue({ id: target.id })
  })

  it('menolak aktor non-OWNER', async () => {
    await expect(updateUserAccount(ownerId, 'PC', { userId: target.id, name: 'Ahmad', email: target.email }))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(repo.updateUserBasic).not.toHaveBeenCalled()
  })

  it('menolak perubahan akun OWNER lain', async () => {
    repo.getUserForManage.mockResolvedValue({ ...target, id: 'owner2', role: 'OWNER' })
    await expect(updateUserAccount(ownerId, 'OWNER', { userId: 'owner2', name: 'X', email: 'x@contoh.test' }))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('menolak pemberian peran OWNER', async () => {
    await expect(updateUserRoleAndUnit(ownerId, 'OWNER', { userId: target.id, role: 'OWNER' }))
      .rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(repo.updateUserRoleAndUnit).not.toHaveBeenCalled()
  })

  it('mewajibkan unit untuk peran organisasi', async () => {
    await expect(updateUserRoleAndUnit(ownerId, 'OWNER', { userId: target.id, role: 'PC' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('menolak menonaktifkan diri sendiri', async () => {
    repo.getUserForManage.mockResolvedValue({ ...target, id: ownerId, role: 'OWNER' })
    await expect(deactivateUser(ownerId, 'OWNER', ownerId)).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })

  it('menghasilkan sandi sementara dan mencatatnya lewat repository', async () => {
    const result = await resetUserPassword(ownerId, 'OWNER', target.id)
    expect(result.email).toBe(target.email)
    expect(result.temporaryPassword.length).toBeGreaterThanOrEqual(8)
    expect(repo.resetUserPassword).toHaveBeenCalledWith(ownerId, target.id, result.temporaryPassword, target.email)
  })

  it('menolak hapus tanpa alasan panjang atau konfirmasi email yang cocok', async () => {
    const input = { userId: target.id, reason: 'singkat', confirmEmail: 'salah@contoh.test' }
    await expect(softDeleteUser(ownerId, 'OWNER', input)).rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    await expect(softDeleteUser(ownerId, 'OWNER', { ...input, reason: 'alasan yang cukup panjang' }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
    expect(repo.softDeleteUser).not.toHaveBeenCalled()
  })

  it('updateUserSchema menormalkan email (trim + lowercase)', () => {
    const parsed = updateUserSchema.parse({ userId: 'clx0000000000000000000001', name: 'Ahmad', email: '  Ahmad@Contoh.TEST  ' })
    expect(parsed.email).toBe('ahmad@contoh.test')
  })

  it('menolak hapus bila akun masih terkait data aktif', async () => {
    repo.hasActiveBlockingLinks.mockResolvedValue(['masih terkait surat aktif'])
    await expect(softDeleteUser(ownerId, 'OWNER', { userId: target.id, reason: 'alasan yang cukup panjang', confirmEmail: target.email }))
      .rejects.toMatchObject({ code: 'CONFLICT' })
  })
})
