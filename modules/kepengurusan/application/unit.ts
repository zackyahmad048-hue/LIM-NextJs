// modules/kepengurusan/application/unit.ts
import type { CreateUnitInput, UpdateUnitInput } from '@/modules/kepengurusan/domain/unit.schema'
import type { UnitRepository } from '@/modules/kepengurusan/domain/unit.repository'
import {
  validateUnitHierarchy,
  type HierarchyUnitInput,
  type TingkatUnit,
} from '@/modules/kepengurusan/domain/unit-hierarchy.rules'
import { ApiError } from '@/lib/api/errors'

export type UnitActor = { isPusat: boolean }

async function loadParentInfo(repo: UnitRepository, parentId: string | null | undefined) {
  if (!parentId) return { parentTingkat: undefined as TingkatUnit | null | undefined, ancestorIds: [] as string[] }
  const parent = await repo.findById(parentId)
  if (!parent) throw new ApiError('NOT_FOUND', 'Induk unit tidak ditemukan', 404)

  const ancestorIds: string[] = []
  let cursor: string | null | undefined = parent.id
  const seen = new Set<string>()
  while (cursor && !seen.has(cursor)) {
    seen.add(cursor)
    ancestorIds.push(cursor)
    const node: Awaited<ReturnType<UnitRepository['findById']>> =
      cursor === parent.id ? parent : await repo.findById(cursor)
    cursor = node?.parentId
  }

  return { parentTingkat: (parent.tingkat ?? null) as TingkatUnit | null, ancestorIds }
}

function assertHierarchy(unit: HierarchyUnitInput, parentTingkat: TingkatUnit | null | undefined, ancestorIds: string[]) {
  const message = validateUnitHierarchy(unit, parentTingkat, ancestorIds)
  if (message) throw new ApiError('VALIDATION_ERROR', message, 422)
}

export async function createUnit(repo: UnitRepository, input: CreateUnitInput) {
  const parentId = input.parentId ?? null
  const { parentTingkat, ancestorIds } = await loadParentInfo(repo, parentId)
  assertHierarchy({ levelCode: input.levelCode, tingkat: input.tingkat, parentId }, parentTingkat, ancestorIds)

  return repo.create({
    namaUnit: input.namaUnit,
    levelCode: input.levelCode,
    tingkat: input.tingkat,
    wilayah: input.wilayah ?? null,
    deskripsi: input.deskripsi ?? null,
    parentId,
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

export async function updateUnit(repo: UnitRepository, id: string, input: UpdateUnitInput, actor: UnitActor = { isPusat: false }) {
  const existing = await repo.findById(id)
  if (!existing) throw new ApiError('NOT_FOUND', 'Unit tidak ditemukan', 404)

  const levelCodeChanged = input.levelCode !== undefined && input.levelCode !== existing.levelCode
  const effectiveParentId = input.parentId !== undefined ? input.parentId ?? null : existing.parentId ?? null
  const parentChanged = input.parentId !== undefined && effectiveParentId !== (existing.parentId ?? null)
  if (!actor.isPusat && (levelCodeChanged || parentChanged)) {
    throw new ApiError('FORBIDDEN', 'Hanya PUSAT yang boleh mengubah kode level atau induk unit', 403)
  }

  const effectiveTingkat = (input.tingkat ?? existing.tingkat ?? null) as TingkatUnit | null
  if (!effectiveTingkat) {
    throw new ApiError('VALIDATION_ERROR', 'Tingkat unit belum terisi; isi tingkat saat mengubah unit ini', 422)
  }
  const effectiveLevelCode = input.levelCode ?? existing.levelCode

  const { parentTingkat, ancestorIds } = await loadParentInfo(repo, effectiveParentId)
  assertHierarchy(
    { id, levelCode: effectiveLevelCode, tingkat: effectiveTingkat, parentId: effectiveParentId },
    parentTingkat,
    ancestorIds,
  )

  return repo.update(id, input)
}

export async function deleteUnit(repo: UnitRepository, id: string) {
  await getUnitById(repo, id)
  return repo.remove(id)
}
