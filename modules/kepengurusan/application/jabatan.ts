// modules/kepengurusan/application/jabatan.ts
import type { CreateJabatanInput, UpdateJabatanInput } from '@/modules/kepengurusan/domain/jabatan.schema'
import type { JabatanRepository } from '@/modules/kepengurusan/domain/jabatan.repository'

export async function createJabatan(repo: JabatanRepository, input: CreateJabatanInput) {
  return repo.create({
    unitId: input.unitId,
    bidangId: input.bidangId ?? null,
    namaJabatan: input.namaJabatan,
    urutanTampilan: input.urutanTampilan ?? 0,
  })
}

export async function listJabatan(repo: JabatanRepository) {
  return repo.list()
}

export async function getJabatanById(repo: JabatanRepository, id: string) {
  const jabatan = await repo.findById(id)
  if (!jabatan) throw new Error('Jabatan tidak ditemukan')
  return jabatan
}

export async function updateJabatan(repo: JabatanRepository, id: string, input: UpdateJabatanInput) {
  return repo.update(id, input)
}

export async function deleteJabatan(repo: JabatanRepository, id: string) {
  await getJabatanById(repo, id)
  return repo.remove(id)
}
