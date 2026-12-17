// modules/authentication/infrastructure/user.repository.ts
// Satu-satunya lapisan yang menyentuh Prisma untuk manajemen akun.
import { hashPassword } from 'better-auth/crypto'
import { prisma } from '@/lib/prisma'
import type { AccountType, Role } from '@/generated/client'

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email }, select: { id: true } })
}

export function findUserById(id: string) {
  return prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true, accountType: true } })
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
  return prisma.$transaction(async (tx) => {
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
}
