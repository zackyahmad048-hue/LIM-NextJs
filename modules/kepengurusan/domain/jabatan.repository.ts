// modules/kepengurusan/domain/jabatan.repository.ts
import type { Jabatan } from '@/generated/client'

// Tipe polos untuk domain — layer domain tidak bergantung model Prisma.
export type UnitUntukJabatan = {
  id: string
  namaUnit: string
  tingkat: 'PP' | 'PW' | 'PC' | null
  levelCode: string
}
export type BidangUntukJabatan = { id: string; namaBidang: string }

export type JabatanDenganUnit = Jabatan & {
  unit: UnitUntukJabatan
  bidang: BidangUntukJabatan | null
}

export interface JabatanRepository {
  create(data: { unitId: string; bidangId?: string | null; namaJabatan: string; urutanTampilan?: number }): Promise<Jabatan>
  list(): Promise<JabatanDenganUnit[]>
  findById(id: string): Promise<Jabatan | null>
  update(id: string, data: { unitId?: string; bidangId?: string | null; namaJabatan?: string; urutanTampilan?: number }): Promise<Jabatan>
  remove(id: string): Promise<{ id: string }>
}
