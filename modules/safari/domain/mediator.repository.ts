// modules/safari/domain/mediator.repository.ts

export interface MediatorRecord {
  id: string
  nama: string
  noHp: string
  email: string | null
  alamat: string | null
  kecamatan: string
  kabupaten: string
  provinsi: string
  peran: 'PENGHUBUNG' | 'PENGANTAR' | 'PENGELOL'
  status: 'AKTIF' | 'TIDAK_AKTIF'
  createdAt: Date
  updatedAt: Date
}

export interface DelegasiMediatorRecord {
  id: string
  delegasiId: string
  mediatorId: string
  tanggal: Date
  aktivitas: string | null
  createdAt: Date
}

export interface CreateMediatorData {
  nama: string
  noHp: string
  email?: string
  alamat?: string
  kecamatan: string
  kabupaten: string
  provinsi: string
  peran?: 'PENGHUBUNG' | 'PENGANTAR' | 'PENGELOL'
  status?: 'AKTIF' | 'TIDAK_AKTIF'
  unitId?: string
}

export interface CreateDelegasiMediatorData {
  delegasiId: string
  mediatorId: string
  tanggal: Date
  aktivitas?: string
}

export interface MediatorRepository {
  create(data: CreateMediatorData): Promise<MediatorRecord>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<MediatorRecord[]>
  findById(id: string): Promise<MediatorRecord | null>
  createDelegasiMediator(data: CreateDelegasiMediatorData): Promise<DelegasiMediatorRecord>
  findDelegasiMediatorByDelegasi(delegasiId: string): Promise<DelegasiMediatorRecord[]>
}
