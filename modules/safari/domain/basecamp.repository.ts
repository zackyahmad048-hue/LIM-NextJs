// modules/safari/domain/basecamp.repository.ts
import type { Basecamp, DelegasiBasecamp } from '@/generated/client'

export interface CreateBasecampData {
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  dusun?: string
  kapasitas?: number
  penanggungJawab?: string
  noHp?: string
  status?: 'AKTIF' | 'TIDAK_AKTIF' | 'DISELESAI'
  unitId?: string
}

export interface CreateDelegasiBasecampData {
  delegasiId: string
  basecampId: string
  tanggalMasuk: Date
  tanggalKeluar?: Date
  keterangan?: string
}

export interface BasecampRepository {
  create(data: CreateBasecampData): Promise<Basecamp>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<Basecamp[]>
  findById(id: string): Promise<Basecamp | null>
  createDelegasiBasecamp(data: CreateDelegasiBasecampData): Promise<DelegasiBasecamp>
  findDelegasiBasecampByDelegasi(delegasiId: string): Promise<DelegasiBasecamp[]>
}