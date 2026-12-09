// modules/safari/domain/titik-mukim.repository.ts

export interface TitikMukimRecord {
  id: string
  unitId: string | null
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun: string | null
  picNama: string | null
  picNoHp: string | null
  kapasitas: number
  createdAt: Date
  updatedAt: Date
}

export interface CreateTitikMukimData {
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun?: string
  picNama?: string
  picNoHp?: string
  kapasitas?: number
  unitId?: string
}

export interface TitikMukimRepository {
  create(data: CreateTitikMukimData): Promise<TitikMukimRecord>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<TitikMukimRecord[]>
  findById(id: string): Promise<TitikMukimRecord | null>
}
