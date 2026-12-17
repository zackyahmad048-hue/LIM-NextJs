import { describe, it, expect, beforeEach, vi } from 'vitest'

const findUserByEmailMock = vi.hoisted(() => vi.fn())
const createUserWithCredentialMock = vi.hoisted(() => vi.fn())

vi.mock('../infrastructure/user.repository', () => ({
  findUserByEmail: (...args: unknown[]) => findUserByEmailMock(...args),
  createUserWithCredential: (...args: unknown[]) => createUserWithCredentialMock(...args),
}))

import { createUserAccount, tipeAkunDariPeran, UserError } from './create-user'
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

    expect(createUserWithCredentialMock).toHaveBeenCalledWith({
      ...input,
      mustChangePassword: false,
    })
    expect(user).toEqual({ id: 'u1' })
  })

  it('akun admin ditandai wajib ganti sandi saat pertama login', async () => {
    await createUserAccount(input, { mustChangePassword: true })

    expect(createUserWithCredentialMock).toHaveBeenCalledWith({
      ...input,
      mustChangePassword: true,
    })
  })

  it('unit yang sudah dipakai akun lain dijelaskan dalam bahasa sehari-hari', async () => {
    createUserWithCredentialMock.mockRejectedValue({
      code: 'P2002',
      meta: { target: ['unitId'] },
    })

    await expect(createUserAccount(input)).rejects.toThrow(
      'Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.'
    )
  })
})

describe('tipeAkunDariPeran', () => {
  it('peran organisasi memakai akun organisasi', () => {
    expect(tipeAkunDariPeran('PW')).toBe('ORGANIZATIONAL')
    expect(tipeAkunDariPeran('PC')).toBe('ORGANIZATIONAL')
    expect(tipeAkunDariPeran('PONDOK_INTERNAL')).toBe('ORGANIZATIONAL')
  })

  it('peran lain memakai akun personal', () => {
    expect(tipeAkunDariPeran('GURU_BANTU')).toBe('PERSONAL')
    expect(tipeAkunDariPeran('ADMIN_SEKRETARIAT')).toBe('PERSONAL')
    expect(tipeAkunDariPeran('LEMBAGA_EKSTERNAL')).toBe('PERSONAL')
  })
})
