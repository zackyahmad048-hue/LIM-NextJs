// modules/safari/infrastructure/prisma-mediator.repository.ts
import { prisma } from '@/lib/prisma'
import type { MediatorRepository, CreateMediatorData, CreateDelegasiMediatorData } from '@/modules/safari/domain/mediator.repository'

export class PrismaMediatorRepository implements MediatorRepository {
  async create(data: CreateMediatorData) {
    return prisma.mediator.create({ data: { ...data, status: data.status || 'AKTIF', peran: data.peran || 'PENGHUBUNG' } })
  }
  async findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }) {
    const where: Record<string, unknown> = {}
    if (filter?.provinsi) where.provinsi = filter.provinsi
    if (filter?.kabupaten) where.kabupaten = filter.kabupaten
    if (filter?.unitId) where.unitId = filter.unitId
    return prisma.mediator.findMany({ where, orderBy: { createdAt: 'desc' } })
  }
  async findById(id: string) {
    return prisma.mediator.findUnique({ where: { id } })
  }
  async createDelegasiMediator(data: CreateDelegasiMediatorData) {
    return prisma.delegasiMediator.create({ data })
  }
  async findDelegasiMediatorByDelegasi(delegasiId: string) {
    return prisma.delegasiMediator.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
  }
}