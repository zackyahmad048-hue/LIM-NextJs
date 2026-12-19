// modules/safari/infrastructure/prisma-laporan-safari.repository.ts
// ADR-019 PR-6c-1: satu-satunya layer yang mengimpor Prisma untuk Laporan Safari.
// Registry delegate per jenis; semua query berjalan dalam tenant context pemanggil.
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type {
  CreateLaporanSafariData,
  LaporanSafariAuditDraft,
  LaporanSafariListFilter,
  LaporanSafariRepository,
  PanitiaInfo,
} from '@/modules/safari/domain/laporan-safari.repository'
import {
  LAPORAN_SAFARI_FIELDS,
  type JenisLaporanSafari,
  type LaporanFieldValues,
  type LaporanSafariRow,
  type LaporanSafariStatus,
} from '@/modules/safari/domain/laporan-safari.types'

type RowRecord = Record<string, unknown>

interface LaporanDelegate {
  findMany(args: Record<string, unknown>): Promise<RowRecord[]>
  findFirst(args: Record<string, unknown>): Promise<RowRecord | null>
  findUnique(args: Record<string, unknown>): Promise<RowRecord | null>
  create(args: Record<string, unknown>): Promise<RowRecord>
  updateMany(args: Record<string, unknown>): Promise<{ count: number }>
  delete(args: Record<string, unknown>): Promise<RowRecord>
  deleteMany(args: Record<string, unknown>): Promise<{ count: number }>
  count(args: Record<string, unknown>): Promise<number>
  groupBy(args: Record<string, unknown>): Promise<RowRecord[]>
}

function delegatesOf(client: typeof prisma): Record<JenisLaporanSafari, LaporanDelegate> {
  return {
    I: client.laporanSafariI as unknown as LaporanDelegate,
    II: client.laporanSafariII as unknown as LaporanDelegate,
    III: client.laporanSafariIII as unknown as LaporanDelegate,
    IV: client.laporanSafariIV as unknown as LaporanDelegate,
    V: client.laporanSafariV as unknown as LaporanDelegate,
  }
}

const delegates = delegatesOf(prisma)

function entityName(jenis: JenisLaporanSafari): string {
  return `LaporanSafari${jenis}`
}

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002'
}

function toRow(jenis: JenisLaporanSafari, record: RowRecord): LaporanSafariRow {
  const row: Record<string, unknown> = {
    id: record.id,
    panitiaSafariDaerahId: record.panitiaSafariDaerahId,
    periode: record.periode,
    status: record.status,
    createdById: record.createdById,
    unitId: record.unitId ?? null,
    deletedAt: (record.deletedAt as Date | null) ?? null,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  }
  for (const field of LAPORAN_SAFARI_FIELDS[jenis]) {
    row[field.name] = record[field.name] ?? null
  }
  return row as unknown as LaporanSafariRow
}

async function writeAudit(
  client: typeof prisma,
  audit: LaporanSafariAuditDraft & { entityId: string },
) {
  await client.auditLog.create({
    data: {
      userId: audit.userId,
      action: audit.action,
      entity: audit.entity ?? 'LaporanSafari',
      entityId: audit.entityId,
      metadata: audit.metadata as never,
      ipAddress: audit.ipAddress,
    },
  })
}

function fieldData(jenis: JenisLaporanSafari, fields: LaporanFieldValues): Record<string, unknown> {
  const data: Record<string, unknown> = {}
  for (const field of LAPORAN_SAFARI_FIELDS[jenis]) {
    const value = fields[field.name]
    if (value !== undefined) data[field.name] = value
  }
  return data
}

export class PrismaLaporanSafariRepository implements LaporanSafariRepository {
  async ringkasanTerkirimPerPanitia() {
    const perJenis = await Promise.all(
      (Object.keys(delegates) as JenisLaporanSafari[]).map(async (jenis) => {
        const rows = await delegates[jenis].groupBy({
          by: ['panitiaSafariDaerahId'],
          where: { status: 'DIKIRIM', deletedAt: null },
          _count: { _all: true },
        })
        return rows.map((r) => ({
          panitiaSafariDaerahId: String(r.panitiaSafariDaerahId),
          jenis,
          jumlah: Number((r._count as RowRecord)?._all ?? r._count ?? 0),
        }))
      }),
    )
    return perJenis.flat()
  }

  async list(jenis: JenisLaporanSafari, filter: LaporanSafariListFilter) {
    const where: Record<string, unknown> = { deletedAt: null }
    if (filter.periode) where.periode = filter.periode
    if (filter.panitiaSafariDaerahId) where.panitiaSafariDaerahId = filter.panitiaSafariDaerahId
    if (filter.status) where.status = filter.status
    const delegate = delegates[jenis]
    const [records, total] = await Promise.all([
      delegate.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }],
        skip: (filter.page - 1) * filter.limit,
        take: filter.limit,
      }),
      delegate.count({ where }),
    ])
    return { rows: records.map((r) => toRow(jenis, r)), total }
  }

  async findById(jenis: JenisLaporanSafari, id: string) {
    const record = await delegates[jenis].findFirst({ where: { id } })
    return record ? toRow(jenis, record) : null
  }

  async findByPanitiaPeriode(jenis: JenisLaporanSafari, panitiaSafariDaerahId: string, periode: string) {
    const record = await delegates[jenis].findUnique({
      where: { panitiaSafariDaerahId_periode: { panitiaSafariDaerahId, periode } },
    })
    return record ? toRow(jenis, record) : null
  }

  async create(jenis: JenisLaporanSafari, data: CreateLaporanSafariData, audit: LaporanSafariAuditDraft) {
    try {
      return await prisma.$transaction(async (tx) => {
        const created = await delegatesOf(tx as unknown as typeof prisma)[jenis].create({
          data: {
            panitiaSafariDaerahId: data.panitiaSafariDaerahId,
            periode: data.periode,
            unitId: data.unitId,
            createdById: data.createdById,
            ...fieldData(jenis, data.fields),
          },
        })
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entity: entityName(jenis), entityId: String(created.id) })
        return toRow(jenis, created)
      })
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ApiError('CONFLICT', 'Laporan periode ini sudah ada', 409)
      }
      throw error
    }
  }

  async update(
    jenis: JenisLaporanSafari,
    id: string,
    fields: LaporanFieldValues,
    audit: LaporanSafariAuditDraft,
    status: LaporanSafariStatus,
  ) {
    return prisma.$transaction(async (tx) => {
      const result = await delegatesOf(tx as unknown as typeof prisma)[jenis].updateMany({
        where: { id, status, deletedAt: null },
        data: fieldData(jenis, fields),
      })
      if (result.count > 0) {
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entity: entityName(jenis), entityId: id })
      }
      return result.count
    })
  }

  async markSent(jenis: JenisLaporanSafari, id: string, audit: LaporanSafariAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const result = await delegatesOf(tx as unknown as typeof prisma)[jenis].updateMany({
        where: { id, status: 'DRAFT', deletedAt: null },
        data: { status: 'DIKIRIM' },
      })
      if (result.count > 0) {
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entity: entityName(jenis), entityId: id })
      }
      return result.count
    })
  }

  async deleteDraft(jenis: JenisLaporanSafari, id: string, audit: LaporanSafariAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const delegate = delegatesOf(tx as unknown as typeof prisma)[jenis]
      const existing = await delegate.findFirst({ where: { id, status: 'DRAFT', deletedAt: null } })
      if (!existing) return 0
      await delegate.delete({ where: { id } })
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entity: entityName(jenis), entityId: id })
      return 1
    })
  }

  async deleteSentWithAudit(
    jenis: JenisLaporanSafari,
    id: string,
    audit: LaporanSafariAuditDraft & { alasan: string },
  ) {
    // Satu transaksi: AuditLog dulu, lalu hapus. Bila audit gagal, transaksi rollback.
    await prisma.$transaction(async (tx) => {
      await writeAudit(tx as unknown as typeof prisma, {
        userId: audit.userId,
        action: audit.action,
        entity: audit.entity ?? entityName(jenis),
        entityId: id,
        metadata: audit.metadata,
        ipAddress: audit.ipAddress,
      })
      const deleted = await delegatesOf(tx as unknown as typeof prisma)[jenis].deleteMany({
        where: { id, status: 'DIKIRIM' },
      })
      if (deleted.count === 0) {
        // Rollback transaksi (termasuk AuditLog di atas) via throw.
        throw new ApiError('NOT_FOUND', 'Laporan terkirim tidak ditemukan atau tidak dapat dihapus', 404)
      }
    })
  }

  async findPanitiaIdByUserId(userId: string) {
    const link = await prisma.userPanitia.findUnique({
      where: { userId },
      select: { panitiaSafariDaerahId: true },
    })
    return link?.panitiaSafariDaerahId ?? null
  }

  async findPanitiaById(id: string): Promise<PanitiaInfo | null> {
    const panitia = await prisma.panitiaSafariDaerah.findUnique({
      where: { id },
      select: { id: true, unitId: true },
    })
    return panitia ?? null
  }

  async recordAudit(audit: LaporanSafariAuditDraft & { entityId: string }) {
    await writeAudit(prisma, audit)
  }
}
