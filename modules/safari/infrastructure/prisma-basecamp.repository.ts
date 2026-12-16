import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type {
  BasecampAuditDraft,
  BasecampRepository,
  CreateBasecampData,
  CreateDelegasiBasecampData,
  UpdateBasecampData,
} from '@/modules/safari/domain/basecamp.repository'

const ENTITY = 'Basecamp'

async function writeAudit(
  client: typeof prisma,
  audit: BasecampAuditDraft & { entityId: string },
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

export class PrismaBasecampRepository implements BasecampRepository {
  async create(data: CreateBasecampData) {
    return prisma.basecamp.create({ data: { ...data, status: data.status || 'AKTIF', kapasitas: data.kapasitas || 1 } })
  }

  async createBerpanitia(data: CreateBasecampData, audit: BasecampAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const created = await tx.basecamp.create({
        data: { ...data, status: data.status || 'AKTIF', kapasitas: data.kapasitas || 1 },
      })
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: created.id })
      return created
    })
  }

  async updateBerpanitia(id: string, data: UpdateBasecampData, audit: BasecampAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.basecamp.updateMany({
        where: { id, deletedAt: null },
        data: { ...data },
      })
      if (result.count === 0) {
        throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
      }
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: id })
      return tx.basecamp.findUniqueOrThrow({ where: { id } })
    })
  }

  async softDeleteBerpanitia(id: string, audit: BasecampAuditDraft) {
    await prisma.$transaction(async (tx) => {
      const result = await tx.basecamp.updateMany({
        where: { id, deletedAt: null },
        data: { deletedAt: new Date() },
      })
      if (result.count === 0) {
        throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
      }
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: id })
    })
  }

  async findPanitiaIdByUserId(userId: string) {
    const link = await prisma.userPanitia.findUnique({
      where: { userId },
      select: { panitiaSafariDaerahId: true },
    })
    return link?.panitiaSafariDaerahId ?? null
  }

  async findPanitiaById(id: string) {
    return prisma.panitiaSafariDaerah.findUnique({
      where: { id },
      select: { id: true, unitId: true, deletedAt: true },
    })
  }

  async recordAudit(audit: BasecampAuditDraft & { entityId: string }) {
    await writeAudit(prisma, audit)
  }

  async findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }) {
    const where: Record<string, unknown> = { deletedAt: null }
    if (filter?.provinsi) where.provinsi = filter.provinsi
    if (filter?.kabupaten) where.kabupaten = filter.kabupaten
    if (filter?.unitId) where.unitId = filter.unitId
    return prisma.basecamp.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
  async findById(id: string) {
    return prisma.basecamp.findUnique({ where: { id } })
  }
  async createDelegasiBasecamp(data: CreateDelegasiBasecampData) {
    return prisma.delegasiBasecamp.create({ data })
  }
  async findDelegasiBasecampByDelegasi(delegasiId: string) {
    return prisma.delegasiBasecamp.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
  }
}
