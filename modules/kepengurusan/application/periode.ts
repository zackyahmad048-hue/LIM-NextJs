// modules/kepengurusan/application/periode.ts
import type { CreatePeriodeInput, UpdatePeriodeInput } from '@/modules/kepengurusan/domain/periode.schema'
import type { PeriodeRepository } from '@/modules/kepengurusan/domain/periode.repository'

export async function createPeriode(repo: PeriodeRepository, input: CreatePeriodeInput) {
  return repo.create({
    namaPeriode: input.namaPeriode,
    tahunMulai: input.tahunMulai,
    tahunSelesai: input.tahunSelesai,
    isActive: input.isActive ?? false,
  })
}

export async function listPeriode(repo: PeriodeRepository) {
  return repo.list()
}

export async function getPeriodeById(repo: PeriodeRepository, id: string) {
  const periode = await repo.findById(id)
  if (!periode) throw new Error('Periode tidak ditemukan')
  return periode
}

export async function updatePeriode(repo: PeriodeRepository, id: string, input: UpdatePeriodeInput) {
  return repo.update(id, input)
}

export async function deletePeriode(repo: PeriodeRepository, id: string) {
  await getPeriodeById(repo, id)
  return repo.remove(id)
}
