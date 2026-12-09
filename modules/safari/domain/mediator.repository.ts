// modules/safari/domain/mediator.repository.ts
import type { Mediator, DelegasiMediator } from '@/generated/client'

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
  create(data: CreateMediatorData): Promise<Mediator>
  findMany(filter?: { provinsi?: string; kabupaten?: string; unitId?: string }): Promise<Mediator[]>
  findById(id: string): Promise<Mediator | null>
  createDelegasiMediator(data: CreateDelegasiMediatorData): Promise<DelegasiMediator>
  findDelegasiMediatorByDelegasi(delegasiId: string): Promise<DelegasiMediator[]>
}