// modules/safari/infrastructure/prisma-jurnal-safari.repository.ts
// ADR-019 PR-6c-2: satu-satunya pengimpor Prisma untuk Jurnal E-Jurnal.
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type {
  JurnalRosterFilter,
  JurnalRosterRow,
  JurnalSafariAuditDraft,
  JurnalSafariRepository,
} from '@/modules/safari/domain/jurnal-safari.repository'
import type { PerbaikiJurnalData } from '@/modules/safari/domain/jurnal-safari.schema'

const ENTITY = 'JurnalHarianSafari'

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002'
}

async function writeAudit(
  client: typeof prisma,
  audit: JurnalSafariAuditDraft & { entityId: string },
) {
  await client.auditLog.create({
    data: {
      userId: audit.userId,
      action: audit.action,
      entity: audit.entity ?? ENTITY,
      entityId: audit.entityId,
      metadata: audit.metadata as never,
      ipAddress: audit.ipAddress,
    },
  })
}

export class PrismaJurnalSafariRepository implements JurnalSafariRepository {
  async create(data: Parameters<JurnalSafariRepository['create']>[0], audit: JurnalSafariAuditDraft) {
    const { delegasiId, tanggal, createdById, ...fields } = data
    try {
      return await prisma.$transaction(async (tx) => {
        const created = await tx.jurnalHarianSafari.create({
          data: { delegasiId, tanggal, createdById, ...fields },
        })
        await writeAudit(tx as unknown as typeof prisma, {
          ...audit,
          entity: audit.entity ?? ENTITY,
          entityId: created.id,
        })
        return created
      })
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ApiError('CONFLICT', 'Jurnal tanggal ini sudah terkirim', 409)
      }
      throw error
    }
  }

  async findById(id: string) {
    return prisma.jurnalHarianSafari.findUnique({ where: { id } })
  }

  async update(id: string, fields: PerbaikiJurnalData, audit: JurnalSafariAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.jurnalHarianSafari.updateMany({
        where: { id },
        data: { ...fields },
      })
      if (result.count > 0) {
        await writeAudit(tx as unknown as typeof prisma, {
          ...audit,
          entity: audit.entity ?? ENTITY,
          entityId: id,
        })
      }
      return result.count
    })
  }

  async deleteWithAudit(id: string, audit: JurnalSafariAuditDraft & { alasan: string }) {
    await prisma.$transaction(async (tx) => {
      await writeAudit(tx as unknown as typeof prisma, {
        userId: audit.userId,
        action: audit.action,
        entity: audit.entity ?? ENTITY,
        entityId: id,
        metadata: audit.metadata,
        ipAddress: audit.ipAddress,
      })
      const deleted = await tx.jurnalHarianSafari.deleteMany({ where: { id } })
      if (deleted.count === 0) {
        throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan atau tidak dapat dihapus', 404)
      }
    })
  }

  async list(filter: {
    dari?: Date
    sampai?: Date
    delegasiId?: string
    panitiaSafariDaerahId?: string
    page: number
    limit: number
  }) {
    const where: Record<string, unknown> = { deletedAt: null }
    if (filter.dari) where.tanggal = { ...(where.tanggal as object | undefined), gte: filter.dari }
    if (filter.sampai) where.tanggal = { ...(where.tanggal as object | undefined), lte: filter.sampai }
    if (filter.delegasiId) where.delegasiId = filter.delegasiId
    if (filter.panitiaSafariDaerahId) {
      where.delegasi = { panitiaSafariDaerahId: filter.panitiaSafariDaerahId }
    }
    const [rows, total] = await Promise.all([
      prisma.jurnalHarianSafari.findMany({
        where,
        orderBy: [{ tanggal: 'desc' }],
        skip: (filter.page - 1) * filter.limit,
        take: filter.limit,
        include: { delegasi: { select: { namaLengkap: true } } },
      }),
      prisma.jurnalHarianSafari.count({ where }),
    ])
    return {
      rows: rows.map((r) => ({
        ...r,
        delegasiNama: r.delegasi.namaLengkap,
      })),
      total,
    }
  }

  async listRoster(filter: JurnalRosterFilter): Promise<JurnalRosterRow[]> {
    // Satu query: delegasi aktif + jurnal pada rentang tanggal (tanpa N+1).
    const rows = await prisma.delegasiSafari.findMany({
      where: {
        status: 'AKTIF',
        deletedAt: null,
        ...(filter.panitiaSafariDaerahId ? { panitiaSafariDaerahId: filter.panitiaSafariDaerahId } : {}),
        ...(filter.delegasiId ? { id: filter.delegasiId } : {}),
      },
      select: {
        id: true,
        namaLengkap: true,
        panitiaSafariDaerahId: true,
        jurnalHarian: {
          where: { deletedAt: null, tanggal: { gte: filter.dari, lte: filter.sampai } },
          select: { id: true, tanggal: true },
        },
      },
      orderBy: { namaLengkap: 'asc' },
    })
    return rows.map((r) => {
      const jurnal: Record<string, string> = {}
      for (const j of r.jurnalHarian) jurnal[j.tanggal.toISOString().slice(0, 10)] = j.id
      return {
        delegasiId: r.id,
        namaLengkap: r.namaLengkap,
        panitiaSafariDaerahId: r.panitiaSafariDaerahId,
        jurnal,
      }
    })
  }

  async findDelegasiById(id: string) {
    return prisma.delegasiSafari.findUnique({
      where: { id },
      select: { id: true, userId: true, panitiaSafariDaerahId: true, namaLengkap: true, status: true, deletedAt: true },
    })
  }

  async findDelegasiByUserId(userId: string) {
    return prisma.delegasiSafari.findFirst({
      where: { userId, status: 'AKTIF', deletedAt: null },
      select: { id: true, userId: true, panitiaSafariDaerahId: true, namaLengkap: true, status: true, deletedAt: true },
    })
  }

  async findPanitiaIdByUserId(userId: string) {
    const link = await prisma.userPanitia.findUnique({
      where: { userId },
      select: { panitiaSafariDaerahId: true },
    })
    return link?.panitiaSafariDaerahId ?? null
  }

  async listBelumMengisi(tanggal: Date, panitiaSafariDaerahId?: string) {
    const start = new Date(Date.UTC(tanggal.getUTCFullYear(), tanggal.getUTCMonth(), tanggal.getUTCDate()))
    const end = new Date(start.getTime() + 86_400_000)
    const rows = await prisma.delegasiSafari.findMany({
      where: {
        status: 'AKTIF',
        deletedAt: null,
        ...(panitiaSafariDaerahId ? { panitiaSafariDaerahId } : {}),
        jurnalHarian: { none: { tanggal: { gte: start, lt: end }, deletedAt: null } },
      },
      select: { id: true, namaLengkap: true, panitiaSafariDaerahId: true },
      orderBy: { namaLengkap: 'asc' },
    })
    return rows.map((r) => ({
      delegasiId: r.id,
      namaLengkap: r.namaLengkap,
      panitiaSafariDaerahId: r.panitiaSafariDaerahId,
    }))
  }

  async recordAudit(audit: JurnalSafariAuditDraft & { entityId: string }) {
    await writeAudit(prisma, audit)
  }
}
