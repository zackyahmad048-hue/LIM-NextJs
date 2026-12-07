// modules/kepengurusan/application/penugasan-struktural.ts
import type { CreatePenugasanStrukturalInput, UpdatePenugasanStrukturalInput } from '@/modules/kepengurusan/domain/penugasan-struktural.schema'
import type { PenugasanStrukturalRepository } from '@/modules/kepengurusan/domain/penugasan-struktural.repository'

export async function createPenugasanStruktural(repo: PenugasanStrukturalRepository, input: CreatePenugasanStrukturalInput) {
  return repo.create({
    userId: input.userId,
    jabatanId: input.jabatanId,
    periodeId: input.periodeId,
    tanggalMulai: input.tanggalMulai ? new Date(input.tanggalMulai) : null,
    tanggalSelesai: input.tanggalSelesai ? new Date(input.tanggalSelesai) : null,
    isActive: input.isActive ?? true,
  })
}

export async function listPenugasanStruktural(repo: PenugasanStrukturalRepository) {
  return repo.list()
}

export async function getPenugasanStrukturalById(repo: PenugasanStrukturalRepository, id: string) {
  const penugasan = await repo.findById(id)
  if (!penugasan) throw new Error('Penugasan tidak ditemukan')
  return penugasan
}

export async function updatePenugasanStruktural(repo: PenugasanStrukturalRepository, id: string, input: UpdatePenugasanStrukturalInput) {
  const data: { userId?: string; jabatanId?: string; periodeId?: string; tanggalMulai?: Date | null; tanggalSelesai?: Date | null; isActive?: boolean } = {}
  if (input.userId !== undefined) data.userId = input.userId
  if (input.jabatanId !== undefined) data.jabatanId = input.jabatanId
  if (input.periodeId !== undefined) data.periodeId = input.periodeId
  if (input.tanggalMulai !== undefined) data.tanggalMulai = input.tanggalMulai ? new Date(input.tanggalMulai) : null
  if (input.tanggalSelesai !== undefined) data.tanggalSelesai = input.tanggalSelesai ? new Date(input.tanggalSelesai) : null
  if (input.isActive !== undefined) data.isActive = input.isActive
  return repo.update(id, data)
}

export async function deletePenugasanStruktural(repo: PenugasanStrukturalRepository, id: string) {
  await getPenugasanStrukturalById(repo, id)
  return repo.remove(id)
}
