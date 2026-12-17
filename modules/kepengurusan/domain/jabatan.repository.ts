// modules/kepengurusan/domain/jabatan.repository.ts
import type { Bidang, Jabatan, UnitOrganisasi } from '@/generated/client'

export type JabatanDenganUnit = Jabatan & {
  unit: UnitOrganisasi
  bidang: Bidang | null
}

export interface JabatanRepository {
  create(data: { unitId: string; bidangId?: string | null; namaJabatan: string; urutanTampilan?: number }): Promise<Jabatan>
  list(): Promise<JabatanDenganUnit[]>
  findById(id: string): Promise<Jabatan | null>
  update(id: string, data: { unitId?: string; bidangId?: string | null; namaJabatan?: string; urutanTampilan?: number }): Promise<Jabatan>
  remove(id: string): Promise<{ id: string }>
}
