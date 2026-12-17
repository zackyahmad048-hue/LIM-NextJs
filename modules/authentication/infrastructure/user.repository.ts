// modules/authentication/infrastructure/user.repository.ts
// Satu-satunya lapisan yang menyentuh Prisma untuk manajemen akun.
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

/** Buat akun organisasi dalam satu transaksi: set role/tipe + tautkan ke unit. */
export async function createUserWithOrg(email: string, role: Role, accountType: AccountType, unitId: string) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.update({
      where: { email },
      data: { role, accountType, emailVerified: true },
      select: { id: true },
    })
    await tx.organizationalAccount.create({
      data: { userId: user.id, unitId },
    })
    return user
  })
}
