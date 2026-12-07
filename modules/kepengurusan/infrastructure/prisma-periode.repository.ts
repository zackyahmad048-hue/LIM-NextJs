// modules/kepengurusan/infrastructure/prisma-periode.repository.ts
import { prisma } from '@/lib/prisma'
import type { PeriodeRepository } from '@/modules/kepengurusan/domain/periode.repository'

export class PrismaPeriodeRepository implements PeriodeRepository {
  async create(data: { namaPeriode: string; tahunMulai: number; tahunSelesai: number; isActive?: boolean }) {
    return prisma.periodeKhidmat.create({
      data: {
        namaPeriode: data.namaPeriode,
        tahunMulai: data.tahunMulai,
        tahunSelesai: data.tahunSelesai,
        isActive: data.isActive ?? false,
      },
    })
  }
  async list() {
    return prisma.periodeKhidmat.findMany({ orderBy: { tahunMulai: 'desc' } })
  }
  async findById(id: string) {
    return prisma.periodeKhidmat.findUnique({ where: { id } })
  }
  async update(id: string, data: { namaPeriode?: string; tahunMulai?: number; tahunSelesai?: number; isActive?: boolean }) {
    return prisma.periodeKhidmat.update({
      where: { id },
      data: {
        ...(data.namaPeriode !== undefined ? { namaPeriode: data.namaPeriode } : {}),
        ...(data.tahunMulai !== undefined ? { tahunMulai: data.tahunMulai } : {}),
        ...(data.tahunSelesai !== undefined ? { tahunSelesai: data.tahunSelesai } : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
      },
    })
  }
  async remove(id: string) {
    const periode = await prisma.periodeKhidmat.delete({ where: { id }, select: { id: true } })
    return { id: periode.id }
  }
}
