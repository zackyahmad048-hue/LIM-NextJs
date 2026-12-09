// modules/safari/infrastructure/prisma-titik-dakwah.repository.ts
import { prisma } from '@/lib/prisma'
import type { TitikDakwahRepository, CreateTitikDakwahData } from '@/modules/safari/domain/titik-dakwah.repository'

export class PrismaTitikDakwahRepository implements TitikDakwahRepository {
  async create(data: CreateTitikDakwahData) {
    return prisma.titikDakwah.create({ data })
  }
  async findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string; titikMukimId?: string }) {
    const where: Record<string, unknown> = {}
    if (filter?.provinsi) where.provinsi = filter.provinsi
    if (filter?.kabupaten) where.kabupaten = filter.kabupaten
    if (filter?.unitId) where.unitId = filter.unitId
    if (filter?.titikMukimId) where.titikMukimId = filter.titikMukimId
    return prisma.titikDakwah.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
  async findById(id: string) {
    return prisma.titikDakwah.findUnique({ where: { id } })
  }
}