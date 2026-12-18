// modules/kepengurusan/infrastructure/prisma-penugasan-struktural.repository.ts
import { prisma } from '@/lib/prisma'
import type { PenugasanStrukturalRepository } from '@/modules/kepengurusan/domain/penugasan-struktural.repository'

export class PrismaPenugasanStrukturalRepository implements PenugasanStrukturalRepository {
  async create(data: { userId: string; jabatanId: string; periodeId: string; tanggalMulai?: Date | null; tanggalSelesai?: Date | null; isActive?: boolean }) {
    return prisma.penugasanStruktural.create({
      data: {
        userId: data.userId,
        jabatanId: data.jabatanId,
        periodeId: data.periodeId,
        ...(data.tanggalMulai != null ? { tanggalMulai: data.tanggalMulai } : {}),
        tanggalSelesai: data.tanggalSelesai ?? null,
        isActive: data.isActive ?? true,
      },
    })
  }
  async list() {
    return prisma.penugasanStruktural.findMany({ orderBy: { createdAt: 'desc' } })
  }
  async findById(id: string) {
    return prisma.penugasanStruktural.findUnique({ where: { id } })
  }
  async update(id: string, data: { userId?: string; jabatanId?: string; periodeId?: string; tanggalMulai?: Date | null; tanggalSelesai?: Date | null; isActive?: boolean }) {
    return prisma.penugasanStruktural.update({
      where: { id },
      data: {
        ...(data.userId !== undefined ? { userId: data.userId } : {}),
        ...(data.jabatanId !== undefined ? { jabatanId: data.jabatanId } : {}),
        ...(data.periodeId !== undefined ? { periodeId: data.periodeId } : {}),
        ...(data.tanggalMulai != null ? { tanggalMulai: data.tanggalMulai } : {}),
        ...(data.tanggalSelesai !== undefined ? { tanggalSelesai: data.tanggalSelesai } : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
      },
    })
  }
  async remove(id: string) {
    const penugasan = await prisma.penugasanStruktural.delete({ where: { id }, select: { id: true } })
    return { id: penugasan.id }
  }
}
