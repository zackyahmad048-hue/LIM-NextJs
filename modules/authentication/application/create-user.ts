// modules/authentication/application/create-user.ts
import { findUserByEmail, createUserWithCredential } from '../infrastructure/user.repository'
import type { CreateUserInput } from '../domain/user.schema'

export class UserError extends Error {}

// Pola seed: buat user + credential via hasher Better Auth, lalu set role/tipe akun.
// Pendaftaran mandiri dimatikan, jadi tidak ada jalur signUpEmail di sini.
export async function createUserAccount(input: CreateUserInput) {
  if (await findUserByEmail(input.email)) throw new UserError('Email sudah terdaftar')

  return createUserWithCredential(input)
}
