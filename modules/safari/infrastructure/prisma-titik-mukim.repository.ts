// modules/safari/infrastructure/prisma-titik-mukim.repository.ts
import { prisma } from '@/lib/prisma'
import type { TitikMukimRepository, CreateTitikMukimData } from '@/modules/safari/domain/titik-mukim.repository'

export class PrismaTitikMukimRepository implements TitikMukimRepository {
  async create(data: CreateTitikMukimData) {
    return prisma.titikMukim.create({ data })
  }
  async findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }) {
    const where: Record<string, unknown> = {}
    if (filter?.provinsi) where.provinsi = filter.provinsi
    if (filter?.kabupaten) where.kabupaten = filter.kabupaten
    if (filter?.unitId) where.unitId = filter.unitId
    return prisma.titikMukim.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
  async findById(id: string) {
    return prisma.titikMukim.findUnique({ where: { id } })
  }
}