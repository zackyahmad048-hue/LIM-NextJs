// modules/safari/infrastructure/prisma-laporan5.repository.ts
import { prisma } from '@/lib/prisma'
import type { Laporan5Repository, CreateLaporan5Data } from '@/modules/safari/domain/laporan5.repository'

export class PrismaLaporan5Repository implements Laporan5Repository {
  async create(data: CreateLaporan5Data) {
    return prisma.laporan5.create({ data: { ...data, status: data.status || 'DRAFT' } })
  }
  async findMany(filter?: { unitId?: string; status?: string }) {
    const where: Record<string, unknown> = {}
    if (filter?.unitId) where.unitId = filter.unitId
    if (filter?.status) where.status = filter.status
    return prisma.laporan5.findMany({ where, orderBy: { nomor: 'asc' } })
  }
  async findById(id: string) {
    return prisma.laporan5.findUnique({ where: { id } })
  }
  async findByUnitAndNomor(unitId: string, nomor: number) {
    return prisma.laporan5.findUnique({ where: { unitId_nomor: { unitId, nomor } } })
  }
  async updateStatus(id: string, status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK') {
    return prisma.laporan5.update({ where: { id }, data: { status } })
  }
}