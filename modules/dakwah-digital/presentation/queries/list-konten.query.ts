import { prisma } from '@/lib/prisma'

export async function listKonten(filter?: { status?: string; jenisKonten?: string }) {
  const where: Record<string, unknown> = {}
  if (filter?.status) where.status = filter.status
  if (filter?.jenisKonten) where.jenisKonten = filter.jenisKonten
  return prisma.kontenDakwah.findMany({ where, orderBy: { createdAt: 'desc' } })
}

// Task queue: pending review konten scoped by tenant context (RLS via unitId)
// Returns basic info for the task queue panel; detail page is /dashboard/dakwah/konten
export async function listPendingKonten(limit = 20) {
  return prisma.kontenDakwah.findMany({
    where: { status: 'PENDING_REVIEW' },
    orderBy: { createdAt: 'desc' },
    take: limit,
    select: {
      id: true,
      judul: true,
      jenisKonten: true,
      createdAt: true,
    },
  })
}

export async function listPendaftaranEvent(kontenId?: string) {
  const where = kontenId ? { kontenId } : {}
  return prisma.pendaftaranEvent.findMany({ where, orderBy: { createdAt: 'desc' } })
}