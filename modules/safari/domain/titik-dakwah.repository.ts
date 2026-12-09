// modules/safari/domain/titik-dakwah.repository.ts

export interface TitikDakwahRecord {
  id: string
  unitId: string | null
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun: string | null
  tipeDakwah: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'
  picNama: string | null
  picNoHp: string | null
  createdAt: Date
  updatedAt: Date
  titikMukimId: string | null
}

export interface CreateTitikDakwahData {
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun?: string
  tipeDakwah?: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'
  picNama?: string
  picNoHp?: string
  unitId?: string
  titikMukimId?: string
}

export interface TitikDakwahRepository {
  create(data: CreateTitikDakwahData): Promise<TitikDakwahRecord>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string; titikMukimId?: string }): Promise<TitikDakwahRecord[]>
  findById(id: string): Promise<TitikDakwahRecord | null>
}
