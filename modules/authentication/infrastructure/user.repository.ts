// modules/authentication/infrastructure/user.repository.ts
// Satu-satunya lapisan yang menyentuh Prisma untuk manajemen akun.
import { hashPassword } from 'better-auth/crypto'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AccountType, Role } from '@/generated/client'

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email }, select: { id: true } })
}

export function findUserById(id: string) {
  return prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true, accountType: true } })
}

export type UserListRow = {
  id: string
  name: string | null
  email: string
  role: Role
  accountType: AccountType
  createdAt: Date
  nonaktifAt: Date | null
  organizationalAccount: { unitId: string } | null
}

export function listUsers() {
  return prisma.user.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      accountType: true,
      createdAt: true,
      nonaktifAt: true,
      organizationalAccount: { select: { unitId: true } },
    },
  })
}

export function setUserRoleAndType(email: string, role: Role, accountType: AccountType) {
  return prisma.user.update({
    where: { email },
    data: { role, accountType, emailVerified: true },
    select: { id: true },
  })
}

/** ADR-019: matikan flag wajib ganti sandi setelah sandi berhasil diganti. */
export function clearMustChangePassword(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { mustChangePassword: false },
    select: { id: true },
  })
}

/** P2002 -> ApiError CONFLICT: satu unit hanya boleh punya satu akun organisasi. */
export function konversiKonflikUnit(error: unknown): ApiError | null {
  if (typeof error !== 'object' || error === null || !('code' in error)) return null
  if ((error as { code?: string }).code !== 'P2002') return null
  const target = String((error as { meta?: { target?: unknown } }).meta?.target ?? '')
  if (!target.includes('unitId')) return null
  return new ApiError('CONFLICT', 'Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.', 409)
}

/**
 * Buat akun + credential (hash via hasher Better Auth) dalam satu transaksi.
 * Dipakai karena pendaftaran mandiri dimatikan: seluruh akun lahir dari
 * server (OWNER di /dashboard/pengguna, pengelola, atau sistem).
 * Tautan unit (OrganizationalAccount) dibuat bila unitId diberikan.
 * mustChangePassword=true → pengguna wajib ganti sandi saat pertama masuk.
 */
export async function createUserWithCredential(input: {
  name: string
  email: string
  password: string
  role: Role
  accountType: AccountType
  unitId?: string
  mustChangePassword?: boolean
}) {
  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: input.name,
          email: input.email,
          role: input.role,
          accountType: input.accountType,
          emailVerified: true,
          mustChangePassword: input.mustChangePassword ?? false,
        },
        select: { id: true },
      })
      await tx.account.create({
        data: {
          userId: user.id,
          accountId: user.id,
          providerId: 'credential',
          password: await hashPassword(input.password),
        },
      })
      if (input.unitId) {
        await tx.organizationalAccount.create({
          data: { userId: user.id, unitId: input.unitId },
        })
      }
      return user
    })
  } catch (error) {
    const konflik = konversiKonflikUnit(error)
    if (konflik) throw konflik
    throw error
  }
}
