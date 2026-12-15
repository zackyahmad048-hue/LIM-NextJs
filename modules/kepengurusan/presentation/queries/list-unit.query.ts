// modules/kepengurusan/presentation/queries/list-unit.query.ts
import { listUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'

const repo = new PrismaUnitRepository()

export async function listUnits() {
  return listUnit(repo)
}
