import { describe, it, expect, beforeEach, vi } from 'vitest'

const findUserByEmailMock = vi.hoisted(() => vi.fn())
const createUserWithCredentialMock = vi.hoisted(() => vi.fn())

vi.mock('../infrastructure/user.repository', () => ({
  findUserByEmail: (...args: unknown[]) => findUserByEmailMock(...args),
  createUserWithCredential: (...args: unknown[]) => createUserWithCredentialMock(...args),
}))

import { createUserAccount, UserError } from './create-user'
import type { CreateUserInput } from '../domain/user.schema'

const input: CreateUserInput = {
  name: 'Ahmad Fauzi',
  email: 'ahmad@contoh.test',
  password: 'sandi-kuat-123',
  role: 'ADMIN_SEKRETARIAT',
  accountType: 'PERSONAL',
}

describe('createUserAccount', () => {
  beforeEach(() => {
    findUserByEmailMock.mockReset().mockResolvedValue(null)
    createUserWithCredentialMock.mockReset().mockResolvedValue({ id: 'u1' })
  })

  it('menolak email yang sudah terdaftar', async () => {
    findUserByEmailMock.mockResolvedValue({ id: 'u1' })

    await expect(createUserAccount(input)).rejects.toBeInstanceOf(UserError)
    expect(createUserWithCredentialMock).not.toHaveBeenCalled()
  })

  it('membuat user + credential di server (tidak lewat signUpEmail)', async () => {
    const user = await createUserAccount(input)

    expect(createUserWithCredentialMock).toHaveBeenCalledWith(input)
    expect(user).toEqual({ id: 'u1' })
  })
})
