// modules/safari/infrastructure/prisma-user-panitia.repository.ts
// ADR-019 PR-6c-2: satu-satunya pengimpor Prisma untuk UserPanitia.
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type {
  UserPanitiaAuditDraft,
  UserPanitiaRepository,
} from '@/modules/safari/domain/user-panitia.repository'

const ENTITY = 'UserPanitia'

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002'
}

async function writeAudit(
  client: typeof prisma,
  audit: UserPanitiaAuditDraft & { entityId: string },
) {
  await client.auditLog.create({
    data: {
      userId: audit.userId,
      action: audit.action,
      entity: ENTITY,
      entityId: audit.entityId,
      metadata: audit.metadata as never,
      ipAddress: audit.ipAddress,
    },
  })
}

export class PrismaUserPanitiaRepository implements UserPanitiaRepository {
  async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true, deletedAt: true },
    })
  }

  async findPanitiaById(id: string) {
    return prisma.panitiaSafariDaerah.findUnique({
      where: { id },
      select: { id: true, deletedAt: true },
    })
  }

  async findLinkByUserId(userId: string) {
    return prisma.userPanitia.findUnique({ where: { userId } })
  }

  async listLinks() {
    return prisma.userPanitia.findMany({ orderBy: [{ panitiaSafariDaerahId: 'asc' }, { userId: 'asc' }] })
  }

  async link(data: { userId: string; panitiaSafariDaerahId: string }, audit: UserPanitiaAuditDraft) {
    try {
      return await prisma.$transaction(async (tx) => {
        const created = await tx.userPanitia.create({ data })
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: created.id })
        return created
      })
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ApiError('CONFLICT', 'Akun sudah tertaut ke panitia; lepas tautan terlebih dahulu', 409)
      }
      throw error
    }
  }

  async unlink(userId: string, audit: UserPanitiaAuditDraft) {
    await prisma.$transaction(async (tx) => {
      const deleted = await tx.userPanitia.deleteMany({ where: { userId } })
      if (deleted.count === 0) {
        throw new ApiError('NOT_FOUND', 'Tautan akun tidak ditemukan', 404)
      }
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: userId })
    })
  }

  async recordAudit(audit: UserPanitiaAuditDraft & { entityId: string }) {
    await writeAudit(prisma, audit)
  }
}
