// modules/daerah-binaan/infrastructure/prisma-daerah-binaan.repository.ts
import { prisma } from '@/lib/prisma'
import type { DaerahBinaanRepository, CreateDaerahBinaanData, CreateLaporanBulananData } from '@/modules/daerah-binaan/domain/daerah-binaan.repository'

export class PrismaDaerahBinaanRepository implements DaerahBinaanRepository {
  async createDaerah(data: CreateDaerahBinaanData) {
    return prisma.daerahBinaan.create({ data })
  }
  async listDaerah() {
    return prisma.daerahBinaan.findMany({ orderBy: { createdAt: 'desc' } })
  }
  async createLaporan(data: CreateLaporanBulananData) {
    return prisma.laporanBulananBinaan.create({ data })
  }
  async listDaerahSimple(filter?: { status?: string }) {
    const where: Record<string, unknown> = {}
    if (filter?.status) where.status = filter.status
    return prisma.daerahBinaan.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
  async listLaporanBulananSimple(filter?: { daerahBinaanId?: string }) {
    const where = filter?.daerahBinaanId ? { daerahBinaanId: filter.daerahBinaanId } : {}
    return prisma.laporanBulananBinaan.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
}