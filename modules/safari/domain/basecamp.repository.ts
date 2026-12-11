// modules/safari/domain/basecamp.repository.ts

export interface BasecampRecord {
  id: string
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  dusun: string | null
  kapasitas: number
  penanggungJawab: string | null
  noHp: string | null
  status: 'AKTIF' | 'TIDAK_AKTIF' | 'DISELESAI'
  createdAt: Date
  updatedAt: Date
}

export interface DelegasiBasecampRecord {
  id: string
  delegasiId: string
  basecampId: string
  tanggalMasuk: Date
  tanggalKeluar: Date | null
  keterangan: string | null
  createdAt: Date
}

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
  create(data: CreateBasecampData): Promise<BasecampRecord>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<BasecampRecord[]>
  findById(id: string): Promise<BasecampRecord | null>
  createDelegasiBasecamp(data: CreateDelegasiBasecampData): Promise<DelegasiBasecampRecord>
  findDelegasiBasecampByDelegasi(delegasiId: string): Promise<DelegasiBasecampRecord[]>
}
