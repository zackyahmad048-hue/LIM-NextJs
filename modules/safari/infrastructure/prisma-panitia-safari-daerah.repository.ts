import { prisma } from '@/lib/prisma'
import type {
  PanitiaSafariDaerahRepository,
  TingkatKepengurusan,
} from '@/modules/safari/domain/panitia-safari-daerah.repository'

export class PrismaPanitiaSafariDaerahRepository implements PanitiaSafariDaerahRepository {
  async findMany(filter?: { tingkat?: TingkatKepengurusan; parentId?: string | null }) {
    return prisma.panitiaSafariDaerah.findMany({
      where: {
        deletedAt: null,
        ...(filter?.tingkat ? { tingkat: filter.tingkat } : {}),
        ...(filter && 'parentId' in filter ? { parentId: filter.parentId } : {}),
      },
      orderBy: [{ tingkat: 'asc' }, { kodeIndeks: 'asc' }],
    })
  }

  async findById(id: string) {
    return prisma.panitiaSafariDaerah.findFirst({ where: { id, deletedAt: null } })
  }

  async findByKodeIndeks(kodeIndeks: string) {
    return prisma.panitiaSafariDaerah.findFirst({ where: { kodeIndeks, deletedAt: null } })
  }
}
