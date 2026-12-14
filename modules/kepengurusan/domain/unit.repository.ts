// modules/kepengurusan/domain/unit.repository.ts
import type { UnitOrganisasi } from '@/generated/client'

export interface UnitRepository {
  create(data: { namaUnit: string; levelCode: string; tingkat?: 'PP' | 'PW' | 'PC' | null; wilayah?: string | null; deskripsi?: string | null; parentId?: string | null }): Promise<UnitOrganisasi>
  list(): Promise<UnitOrganisasi[]>
  findById(id: string): Promise<UnitOrganisasi | null>
  update(id: string, data: { namaUnit?: string; levelCode?: string; tingkat?: 'PP' | 'PW' | 'PC' | null; wilayah?: string | null; deskripsi?: string | null; parentId?: string | null }): Promise<UnitOrganisasi>
  remove(id: string): Promise<{ id: string }>
}
