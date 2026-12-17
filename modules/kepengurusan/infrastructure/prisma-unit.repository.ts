// modules/kepengurusan/infrastructure/prisma-unit.repository.ts
import { prisma } from '@/lib/prisma'
import type { UnitRepository } from '@/modules/kepengurusan/domain/unit.repository'

export class PrismaUnitRepository implements UnitRepository {
  async create(data: { namaUnit: string; levelCode: string; tingkat?: 'PP' | 'PW' | 'PC' | null; wilayah?: string | null; deskripsi?: string | null; parentId?: string | null }) {
    return prisma.unitOrganisasi.create({
      data: {
        namaUnit: data.namaUnit,
        levelCode: data.levelCode,
        tingkat: data.tingkat ?? null,
        wilayah: data.wilayah ?? null,
        deskripsi: data.deskripsi ?? null,
        parentId: data.parentId ?? null,
      },
    })
  }
  async list() {
    // Urutan tingkat (PP → PW → PC, urutan enum DB) lalu nama unit.
    return prisma.unitOrganisasi.findMany({
      orderBy: [{ tingkat: 'asc' }, { namaUnit: 'asc' }],
    })
  }
  async findById(id: string) {
    return prisma.unitOrganisasi.findUnique({ where: { id } })
  }
  async update(id: string, data: { namaUnit?: string; levelCode?: string; tingkat?: 'PP' | 'PW' | 'PC' | null; wilayah?: string | null; deskripsi?: string | null; parentId?: string | null }) {
    return prisma.unitOrganisasi.update({
      where: { id },
      data: {
        ...(data.namaUnit !== undefined ? { namaUnit: data.namaUnit } : {}),
        ...(data.levelCode !== undefined ? { levelCode: data.levelCode } : {}),
        ...(data.tingkat !== undefined ? { tingkat: data.tingkat } : {}),
        ...(data.wilayah !== undefined ? { wilayah: data.wilayah } : {}),
        ...(data.deskripsi !== undefined ? { deskripsi: data.deskripsi } : {}),
        ...(data.parentId !== undefined ? { parentId: data.parentId } : {}),
      },
    })
  }
  async remove(id: string) {
    const unit = await prisma.unitOrganisasi.delete({ where: { id }, select: { id: true } })
    return { id: unit.id }
  }
}
