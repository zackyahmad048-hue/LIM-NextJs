// modules/kepengurusan/application/unit.ts
import type { CreateUnitInput, UpdateUnitInput } from '@/modules/kepengurusan/domain/unit.schema'
import type { UnitRepository } from '@/modules/kepengurusan/domain/unit.repository'

export async function createUnit(repo: UnitRepository, input: CreateUnitInput) {
  return repo.create({
    namaUnit: input.namaUnit,
    levelCode: input.levelCode,
    tingkat: input.tingkat ?? null,
    wilayah: input.wilayah ?? null,
    deskripsi: input.deskripsi ?? null,
    parentId: input.parentId ?? null,
  })
}

export async function listUnit(repo: UnitRepository) {
  return repo.list()
}

export async function getUnitById(repo: UnitRepository, id: string) {
  const unit = await repo.findById(id)
  if (!unit) throw new Error('Unit tidak ditemukan')
  return unit
}

export async function updateUnit(repo: UnitRepository, id: string, input: UpdateUnitInput) {
  return repo.update(id, input)
}

export async function deleteUnit(repo: UnitRepository, id: string) {
  await getUnitById(repo, id)
  return repo.remove(id)
}
