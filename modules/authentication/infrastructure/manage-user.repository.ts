// modules/authentication/infrastructure/manage-user.repository.ts
// Satu-satunya lapisan yang menyentuh Prisma untuk aksi kelola akun OWNER.
import { hashPassword } from 'better-auth/crypto'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AccountType, Role } from '@/generated/client'

function isEmailUniqueViolation(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('code' in error)) return false
  if ((error as { code?: string }).code !== 'P2002') return false
  const target = (error as { meta?: { target?: unknown } }).meta?.target
  const text = Array.isArray(target) ? target.join(',') : String(target ?? '')
  return text.includes('email')
}

type AuditDraft = {
  actorId: string
  action: string
  entityId: string
  metadata?: Record<string, unknown>
}

async function writeAudit(tx: Pick<typeof prisma, 'auditLog'>, audit: AuditDraft) {
  await tx.auditLog.create({
    data: {
      userId: audit.actorId,
      action: audit.action,
      entity: 'User',
      entityId: audit.entityId,
      metadata: audit.metadata as never,
    },
  })
}

export function getUserForManage(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      accountType: true,
      deletedAt: true,
      nonaktifAt: true,
      organizationalAccount: { select: { unitId: true } },
    },
  })
}

export async function updateUserBasic(
  actorId: string,
  userId: string,
  data: { name: string; email: string },
  before: { name: string | null; email: string },
) {
  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.update({ where: { id: userId }, data, select: { id: true, name: true, email: true } })
      await writeAudit(tx, {
        actorId,
        action: 'USER_UPDATED',
        entityId: userId,
        metadata: { before, after: { name: user.name, email: user.email } },
      })
      return user
    })
  } catch (error) {
    if (isEmailUniqueViolation(error)) throw new ApiError('CONFLICT', 'Email sudah dipakai akun lain', 409)
    throw error
  }
}

export function updateUserRoleAndUnit(
  actorId: string,
  input: { userId: string; role: Role; accountType: AccountType; unitId: string | null; beforeUnitId: string | null; beforeRole: Role; beforeAccountType: AccountType },
) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.update({
      where: { id: input.userId },
      data: { role: input.role, accountType: input.accountType },
      select: { id: true, role: true, accountType: true },
    })
    if (input.accountType === 'ORGANIZATIONAL' && input.unitId) {
      await tx.organizationalAccount.upsert({
        where: { userId: input.userId },
        create: { userId: input.userId, unitId: input.unitId },
        update: { unitId: input.unitId },
      })
    } else {
      await tx.organizationalAccount.deleteMany({ where: { userId: input.userId } })
    }
    await writeAudit(tx, {
      actorId,
      action: 'USER_ROLE_UPDATED',
      entityId: input.userId,
      metadata: {
        before: { role: input.beforeRole, accountType: input.beforeAccountType, unitId: input.beforeUnitId },
        after: { role: user.role, accountType: user.accountType, unitId: input.unitId },
      },
    })
    return user
  })
}

export function setUserNonaktif(actorId: string, userId: string, nonaktifAt: Date | null, beforeNonaktifAt: Date | null) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.update({ where: { id: userId }, data: { nonaktifAt }, select: { id: true, email: true, role: true, nonaktifAt: true } })
    if (nonaktifAt) {
      await tx.session.deleteMany({ where: { userId } })
      await tx.apikey.updateMany({ where: { referenceId: userId }, data: { enabled: false } })
    }
    await writeAudit(tx, {
      actorId,
      action: nonaktifAt ? 'USER_DEACTIVATED' : 'USER_REACTIVATED',
      entityId: userId,
      metadata: { before: { nonaktifAt: beforeNonaktifAt }, after: { nonaktifAt: user.nonaktifAt } },
    })
    return user
  })
}

export function resetUserPassword(actorId: string, userId: string, password: string, targetEmail: string) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.account.updateMany({
      where: { userId, providerId: 'credential' },
      data: { password: await hashPassword(password) },
    })
    if (updated.count === 0) throw new ApiError('NOT_FOUND', 'Akun login tidak ditemukan', 404)
    await tx.user.update({ where: { id: userId }, data: { mustChangePassword: true } })
    await tx.session.deleteMany({ where: { userId } })
    await writeAudit(tx, { actorId, action: 'USER_PASSWORD_RESET', entityId: userId, metadata: { targetEmail } })
  })
}

export function softDeleteUser(actorId: string, userId: string, reason: string, before: { email: string; nonaktifAt: Date | null }) {
  return prisma.$transaction(async (tx) => {
    const now = new Date()
    const user = await tx.user.update({
      where: { id: userId },
      data: { deletedAt: now, nonaktifAt: now },
      select: { id: true, email: true, role: true, deletedAt: true, nonaktifAt: true },
    })
    await tx.session.deleteMany({ where: { userId } })
    await tx.apikey.updateMany({ where: { referenceId: userId }, data: { enabled: false } })
    await writeAudit(tx, {
      actorId,
      action: 'USER_DELETED',
      entityId: userId,
      metadata: { before: { email: before.email, nonaktifAt: before.nonaktifAt }, after: { deletedAt: user.deletedAt, nonaktifAt: user.nonaktifAt }, reason },
    })
    return user
  })
}

export function hasActiveBlockingLinks(userId: string) {
  return Promise.all([
    prisma.letter.count({ where: { OR: [{ createdById: userId }, { updatedById: userId }, { reviewedById: userId }, { approvedById: userId }], deletedAt: null } }),
    prisma.penugasan.count({ where: { OR: [{ dosenPenanggungId: userId }, { mandatPengawasId: userId }, { createdById: userId }], status: { in: ['DIAJUKAN', 'DIAKTIFKAN', 'DIPERPANJANG'] }, deletedAt: null } }),
    prisma.userPanitia.count({ where: { userId, panitiaSafariDaerah: { deletedAt: null } } }),
    prisma.delegasiSafari.count({ where: { userId, status: 'AKTIF', deletedAt: null } }),
    prisma.permohonanGuruBantu.count({ where: { diajukanOlehId: userId, statusPermohonan: { notIn: ['SELESAI', 'DICABUT', 'DITOLAK'] } } }),
    prisma.laporanBulananBinaan.count({ where: { pelaporId: userId } }),
    prisma.organizationalAccount.count({ where: { userId } }),
  ]).then(([letter, penugasan, userPanitia, delegasi, permohonan, laporanBinaan, organizational]) => {
    const reasons: string[] = []
    if (letter > 0) reasons.push('masih terkait surat aktif')
    if (penugasan > 0) reasons.push('masih terkait penugasan aktif')
    if (userPanitia > 0) reasons.push('masih terhubung sebagai panitia Safari aktif')
    if (delegasi > 0) reasons.push('masih terhubung sebagai delegasi Safari aktif')
    if (permohonan > 0) reasons.push('masih memiliki permohonan guru bantu yang belum selesai')
    if (laporanBinaan > 0) reasons.push('masih memiliki laporan binaan')
    if (organizational > 0) reasons.push('masih terhubung ke unit organisasi (ubah peran/unit dulu)')
    return reasons
  })
}
