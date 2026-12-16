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
  panitiaSafariDaerahId: string | null
  unitId: string | null
  createdById: string | null
  deletedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface BasecampAuditDraft {
  userId: string
  action: string
  metadata?: Record<string, unknown>
  ipAddress?: string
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
  panitiaSafariDaerahId: string
  unitId: string
  createdById: string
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
}

export interface CreateDelegasiBasecampData {
  delegasiId: string
  basecampId: string
  tanggalMasuk: Date
  tanggalKeluar?: Date
  keterangan?: string
}

export interface UpdateBasecampData {
  nama?: string
  alamat?: string
  provinsi?: string
  kabupaten?: string
  kecamatan?: string
  dusun?: string
  kapasitas?: number
  penanggungJawab?: string
  noHp?: string
  status?: 'AKTIF' | 'TIDAK_AKTIF' | 'DISELESAI'
  panitiaSafariDaerahId?: string
  unitId?: string
}

export interface BasecampRepository {
  create(data: CreateBasecampData): Promise<BasecampRecord>
  createBerpanitia(data: CreateBasecampData, audit: BasecampAuditDraft): Promise<BasecampRecord>
  updateBerpanitia(id: string, data: UpdateBasecampData, audit: BasecampAuditDraft): Promise<BasecampRecord>
  softDeleteBerpanitia(id: string, audit: BasecampAuditDraft): Promise<void>
  findPanitiaIdByUserId(userId: string): Promise<string | null>
  findPanitiaById(id: string): Promise<{ id: string; unitId: string | null; deletedAt: Date | null } | null>
  recordAudit(audit: BasecampAuditDraft & { entityId: string }): Promise<void>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<BasecampRecord[]>
  findById(id: string): Promise<BasecampRecord | null>
  createDelegasiBasecamp(data: CreateDelegasiBasecampData): Promise<DelegasiBasecampRecord>
  findDelegasiBasecampByDelegasi(delegasiId: string): Promise<DelegasiBasecampRecord[]>
}
