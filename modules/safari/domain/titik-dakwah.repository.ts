// modules/safari/domain/titik-dakwah.repository.ts
import type { TitikDakwah } from '@/generated/client'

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
  create(data: CreateTitikDakwahData): Promise<TitikDakwah>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string; titikMukimId?: string }): Promise<TitikDakwah[]>
  findById(id: string): Promise<TitikDakwah | null>
}