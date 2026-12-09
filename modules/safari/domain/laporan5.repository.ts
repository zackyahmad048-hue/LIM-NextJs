// modules/safari/domain/laporan5.repository.ts
import type { Laporan5 } from '@/generated/client'

export interface CreateLaporan5Data {
  unitId?: string
  nomor: number  // 1-5
  judul: string
  isi: string
  tanggal: Date
  status?: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  createdById: string
}

export interface Laporan5Repository {
  create(data: CreateLaporan5Data): Promise<Laporan5>
  findMany(filter?: { unitId?: string; status?: string }): Promise<Laporan5[]>
  findById(id: string): Promise<Laporan5 | null>
  findByUnitAndNomor(unitId: string, nomor: number): Promise<Laporan5 | null>
  updateStatus(id: string, status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'): Promise<Laporan5>
}