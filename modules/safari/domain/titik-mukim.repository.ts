// modules/safari/domain/titik-mukim.repository.ts
import type { TitikMukim } from '@/generated/client'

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
  create(data: CreateTitikMukimData): Promise<TitikMukim>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<TitikMukim[]>
  findById(id: string): Promise<TitikMukim | null>
}