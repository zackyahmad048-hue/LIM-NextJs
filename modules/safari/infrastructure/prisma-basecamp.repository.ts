// modules/safari/infrastructure/prisma-basecamp.repository.ts
import { prisma } from '@/lib/prisma'
import type { BasecampRepository, CreateBasecampData, CreateDelegasiBasecampData } from '@/modules/safari/domain/basecamp.repository'

export class PrismaBasecampRepository implements BasecampRepository {
  async create(data: CreateBasecampData) {
    return prisma.basecamp.create({ data: { ...data, status: data.status || 'AKTIF', kapasitas: data.kapasitas || 1 } })
  }
  async findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }) {
    const where: Record<string, unknown> = {}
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