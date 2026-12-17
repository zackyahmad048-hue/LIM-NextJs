// modules/kepengurusan/infrastructure/prisma-jabatan.repository.ts
import { prisma } from '@/lib/prisma'
import type { JabatanRepository } from '@/modules/kepengurusan/domain/jabatan.repository'

export class PrismaJabatanRepository implements JabatanRepository {
  async create(data: { unitId: string; bidangId?: string | null; namaJabatan: string; urutanTampilan?: number }) {
    return prisma.jabatan.create({
      data: {
        unitId: data.unitId,
        bidangId: data.bidangId ?? null,
        namaJabatan: data.namaJabatan,
        urutanTampilan: data.urutanTampilan ?? 0,
      },
    })
  }
  async list() {
    return prisma.jabatan.findMany({
      orderBy: { urutanTampilan: 'asc' },
      include: { unit: true, bidang: true },
    })
  }
  async findById(id: string) {
    return prisma.jabatan.findUnique({ where: { id } })
  }
  async update(id: string, data: { unitId?: string; bidangId?: string | null; namaJabatan?: string; urutanTampilan?: number }) {
    return prisma.jabatan.update({
      where: { id },
      data: {
        ...(data.unitId !== undefined ? { unitId: data.unitId } : {}),
        ...(data.bidangId !== undefined ? { bidangId: data.bidangId } : {}),
        ...(data.namaJabatan !== undefined ? { namaJabatan: data.namaJabatan } : {}),
        ...(data.urutanTampilan !== undefined ? { urutanTampilan: data.urutanTampilan } : {}),
      },
    })
  }
  async remove(id: string) {
    const jabatan = await prisma.jabatan.delete({ where: { id }, select: { id: true } })
    return { id: jabatan.id }
  }
}
