import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type {
  PanitiaAuditDraft,
  PanitiaSafariDaerahRepository,
  TingkatKepengurusan,
} from '@/modules/safari/domain/panitia-safari-daerah.repository'

const ENTITY = 'PanitiaSafariDaerah'

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002'
}

export class PrismaPanitiaSafariDaerahRepository implements PanitiaSafariDaerahRepository {
  async findMany(filter?: { tingkat?: TingkatKepengurusan; parentId?: string | null }) {
    return prisma.panitiaSafariDaerah.findMany({
      where: {
        deletedAt: null,
        ...(filter?.tingkat ? { tingkat: filter.tingkat } : {}),
        ...(filter && 'parentId' in filter ? { parentId: filter.parentId } : {}),
      },
      orderBy: [{ tingkat: 'asc' }, { kodeIndeks: 'asc' }],
    })
  }

  async findManyAll(filter?: { tingkat?: TingkatKepengurusan }) {
    return prisma.panitiaSafariDaerah.findMany({
      where: { ...(filter?.tingkat ? { tingkat: filter.tingkat } : {}) },
      orderBy: [{ tingkat: 'asc' }, { kodeIndeks: 'asc' }],
    })
  }

  // Termasuk soft-delete: use case update/restore perlu membedakan tidak ada vs terhapus.
  async findById(id: string) {
    return prisma.panitiaSafariDaerah.findFirst({ where: { id } })
  }

  async findByKodeIndeks(kodeIndeks: string) {
    return prisma.panitiaSafariDaerah.findFirst({ where: { kodeIndeks } })
  }

  async findByUnitId(unitId: string) {
    return prisma.panitiaSafariDaerah.findUnique({ where: { unitId } })
  }

  async findUnitById(unitId: string) {
    return prisma.unitOrganisasi.findUnique({
      where: { id: unitId },
      select: { id: true, tingkat: true },
    })
  }

  // Keputusan Owner 2026-12-15: unit aktor dari OrganizationalAccount
  // (satu-satunya sumber yang ada), BUKAN PenugasanStruktural aktif.
  async findUnitIdsByUserId(userId: string) {
    const org = await prisma.organizationalAccount.findUnique({
      where: { userId },
      select: { unitId: true },
    })
    return org ? [org.unitId] : []
  }

  async create(
    data: { nama: string; kodeIndeks: string; unitId: string; tingkat: TingkatKepengurusan },
    audit: PanitiaAuditDraft,
  ) {
    try {
      return await prisma.$transaction(async (tx) => {
        const created = await tx.panitiaSafariDaerah.create({ data: { ...data, parentId: null } })
        await tx.auditLog.create({
          data: {
            userId: audit.userId,
            action: audit.action,
            entity: ENTITY,
            entityId: created.id,
            metadata: audit.metadata,
            ipAddress: audit.ipAddress,
          },
        })
        return created
      })
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ApiError('CONFLICT', 'Kode indeks sudah dipakai atau unit sudah memiliki panitia', 409)
      }
      throw error
    }
  }

  async update(id: string, data: { nama?: string; kodeIndeks?: string }, audit: PanitiaAuditDraft) {
    try {
      return await prisma.$transaction(async (tx) => {
        const updated = await tx.panitiaSafariDaerah.update({ where: { id }, data })
        await tx.auditLog.create({
          data: {
            userId: audit.userId,
            action: audit.action,
            entity: ENTITY,
            entityId: updated.id,
            metadata: audit.metadata,
            ipAddress: audit.ipAddress,
          },
        })
        return updated
      })
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ApiError('CONFLICT', 'Kode indeks sudah dipakai panitia lain', 409)
      }
      throw error
    }
  }

  async restore(id: string, audit: PanitiaAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const restored = await tx.panitiaSafariDaerah.update({ where: { id }, data: { deletedAt: null } })
      await tx.auditLog.create({
        data: {
          userId: audit.userId,
          action: audit.action,
          entity: ENTITY,
          entityId: restored.id,
          metadata: audit.metadata,
          ipAddress: audit.ipAddress,
        },
      })
      return restored
    })
  }

  async deactivate(id: string, audit: PanitiaAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const deactivated = await tx.panitiaSafariDaerah.update({ where: { id }, data: { deletedAt: new Date() } })
      await tx.auditLog.create({
        data: {
          userId: audit.userId,
          action: audit.action,
          entity: ENTITY,
          entityId: deactivated.id,
          metadata: audit.metadata,
          ipAddress: audit.ipAddress,
        },
      })
      return deactivated
    })
  }

  async recordAudit(audit: PanitiaAuditDraft & { entityId: string }) {
    await prisma.auditLog.create({
      data: {
        userId: audit.userId,
        action: audit.action,
        entity: ENTITY,
        entityId: audit.entityId,
        metadata: audit.metadata,
        ipAddress: audit.ipAddress,
      },
    })
  }
}
