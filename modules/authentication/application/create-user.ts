// modules/authentication/application/create-user.ts
import { findUserByEmail, createUserWithCredential } from '../infrastructure/user.repository'
import type { CreateUserInput } from '../domain/user.schema'

export class UserError extends Error {}

// Peran yang memakai unit organisasi; peran lain memakai akun personal.
const PERAN_ORGANISASI = ['PW', 'PC', 'PONDOK_INTERNAL'] as const

export function tipeAkunDariPeran(role: string): 'PERSONAL' | 'ORGANIZATIONAL' {
  return (PERAN_ORGANISASI as readonly string[]).includes(role) ? 'ORGANIZATIONAL' : 'PERSONAL'
}

export function perluUnit(role: string): boolean {
  return (PERAN_ORGANISASI as readonly string[]).includes(role)
}

// Pendaftaran mandiri dimatikan, jadi tidak ada jalur signUpEmail di sini.
// mustChangePassword dipakai untuk akun buatan admin (sandi sementara).
export async function createUserAccount(
  input: CreateUserInput,
  options?: { mustChangePassword?: boolean }
) {
  if (await findUserByEmail(input.email)) throw new UserError('Email sudah terdaftar')

  try {
    return await createUserWithCredential({
      ...input,
      mustChangePassword: options?.mustChangePassword ?? false,
    })
  } catch (error) {
    // Satu unit hanya boleh punya satu akun organisasi (batasan skema).
    const err = error as { code?: string; meta?: { target?: string[] } }
    if (err.code === 'P2002' && err.meta?.target?.includes('unitId')) {
      throw new UserError('Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.')
    }
    throw error
  }
}
