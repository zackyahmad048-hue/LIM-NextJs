import { Prisma } from '@/generated/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'
import { getDaerahBinaanActionsForRole } from '@/modules/authorization/domain/matrix'

export type BinaanActor = AuthzSubject & { ipAddress?: string }

function assertCan(subject: AuthzSubject, action: 'read' | 'create' | 'update' | 'delete' | 'approve') {
  const allowed = getDaerahBinaanActionsForRole(subject.role)
  if (!allowed.includes(action)) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin untuk aksi ini', 403)
}

async function checkWilayahAccess(actor: BinaanActor, provinsi: string, kabupaten: string) {
  if (actor.role !== 'PW' && actor.role !== 'PC') return
  const orgAccount = await prisma.organizationalAccount.findUnique({ where: { userId: actor.userId }, include: { unit: true } })
  const unitWilayah = orgAccount?.unit?.wilayah
  if (!unitWilayah) throw new ApiError('FORBIDDEN', 'Akun organisasi tidak terhubung ke unit', 403)
  const inWilayah = actor.role === 'PW' ? provinsi === unitWilayah : kabupaten === unitWilayah
  if (!inWilayah) throw new ApiError('FORBIDDEN', 'Di luar wilayah Anda', 403)
}

export async function listDaerah(input: { page: number; limit: number; cursor?: string; status?: string }, actor: BinaanActor) {
  assertCan(actor, 'read')
  const where: Prisma.DaerahBinaanWhereInput = {}
  if (input.status) where.status = input.status as never
  // shortcut: PW/PC wilayah filtering not applied at query level (requires unit wilayah join); enforced on create/report
  if (input.cursor) {
    const rows = await prisma.daerahBinaan.findMany({
      where,
      take: input.limit + 1,
      ...(input.cursor ? { cursor: { id: input.cursor }, skip: 1 } : {}),
      orderBy: { id: 'desc' },
    })
    const hasMore = rows.length > input.limit
    const items = hasMore ? rows.slice(0, input.limit) : rows
    return { items, total: items.length, hasMore, nextCursor: hasMore ? items[items.length - 1]?.id ?? null : null }
  }
  const [items, total] = await Promise.all([
    prisma.daerahBinaan.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.daerahBinaan.count({ where }),
  ])
  return { items, total, hasMore: input.page * input.limit < total, nextCursor: null as string | null }
}

export async function createDaerahRecord(input: { namaLokasi: string; provinsi: string; kabupaten: string; kecamatan: string; deskripsiKondisi: string; sumberLokasi?: string }, actor: BinaanActor) {
  assertCan(actor, 'create')
  await checkWilayahAccess(actor, input.provinsi, input.kabupaten)
  return prisma.daerahBinaan.create({ data: { ...input, picLokalId: actor.userId, unitId: actor.organisasiId ?? undefined } })
}

export async function listLaporanBulanan(input: { page: number; limit: number; daerahBinaanId?: string }, actor: BinaanActor) {
  assertCan(actor, 'read')
  const where: Prisma.LaporanBulananBinaanWhereInput = {}
  if (input.daerahBinaanId) where.daerahBinaanId = input.daerahBinaanId
  const [items, total] = await Promise.all([
    prisma.laporanBulananBinaan.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.laporanBulananBinaan.count({ where }),
  ])
  return { items, total }
}

export async function createLaporanBulananRecord(input: { daerahBinaanId: string; bulan: number; tahun: number; kegiatanDilakukan: string; jumlahPesertaEstimasi?: number; dampakNaratif: string; tantanganHambatan?: string; rencanaBulanDepan?: string }, actor: BinaanActor) {
  assertCan(actor, 'create')
  const daerah = await prisma.daerahBinaan.findUnique({ where: { id: input.daerahBinaanId } })
  if (!daerah) throw new ApiError('NOT_FOUND', 'Daerah binaan tidak ditemukan', 404)
  await checkWilayahAccess(actor, daerah.provinsi, daerah.kabupaten)
  return prisma.laporanBulananBinaan.create({ data: { ...input, pelaporId: actor.userId } })
}

// Presentation-layer query helpers (no authZ, simple queries)
export async function listDaerahBinaanSimple(filter?: { status?: string }) {
  const where: Prisma.DaerahBinaanWhereInput = {}
  if (filter?.status) where.status = filter.status as never
  return prisma.daerahBinaan.findMany({ where, orderBy: { createdAt: 'desc' } })
}

export async function listLaporanBulananBinaanSimple(daerahBinaanId?: string) {
  const where = daerahBinaanId ? { daerahBinaanId } : {}
  return prisma.laporanBulananBinaan.findMany({ where, orderBy: { createdAt: 'desc' } })
}
