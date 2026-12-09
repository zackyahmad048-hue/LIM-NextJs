// modules/safari/application/laporan5.ts
import type { Laporan5Repository, CreateLaporan5Data } from '@/modules/safari/domain/laporan5.repository'
import type { CreateLaporan5Input, UpdateLaporan5StatusInput } from '@/modules/safari/domain/laporan5.schema'

export class Laporan5Error extends Error {
  constructor(message: string) { super(message); this.name = 'Laporan5Error' }
}

export async function createLaporan5(repo: Laporan5Repository, input: CreateLaporan5Input, userId: string) {
  const data: CreateLaporan5Data = { ...input, createdById: userId }
  return repo.create(data)
}

export async function updateLaporan5Status(repo: Laporan5Repository, input: UpdateLaporan5StatusInput) {
  const existing = await repo.findById(input.id)
  if (!existing) throw new Laporan5Error('Laporan tidak ditemukan')
  return repo.updateStatus(input.id, input.status)
}