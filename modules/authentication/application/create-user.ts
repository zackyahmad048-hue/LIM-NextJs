// modules/authentication/application/create-user.ts
import { findUserByEmail, createUserWithCredential } from '../infrastructure/user.repository'
import { ORG_ROLES, type CreateUserInput } from '../domain/user.schema'

export class UserError extends Error {}

// Peran yang memakai unit organisasi; peran lain memakai akun personal.
export function tipeAkunDariPeran(role: string): 'PERSONAL' | 'ORGANIZATIONAL' {
  return (ORG_ROLES as readonly string[]).includes(role) ? 'ORGANIZATIONAL' : 'PERSONAL'
}

export function perluUnit(role: string): boolean {
  return (ORG_ROLES as readonly string[]).includes(role)
}

// Pendaftaran mandiri dimatikan, jadi tidak ada jalur signUpEmail di sini.
// mustChangePassword dipakai untuk akun buatan admin (sandi sementara).
export async function createUserAccount(
  input: CreateUserInput,
  options?: { mustChangePassword?: boolean }
) {
  if (await findUserByEmail(input.email)) throw new UserError('Email sudah terdaftar')

  return createUserWithCredential({
    ...input,
    mustChangePassword: options?.mustChangePassword ?? false,
  })
}
