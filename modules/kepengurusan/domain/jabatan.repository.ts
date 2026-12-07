// modules/kepengurusan/domain/jabatan.repository.ts
import type { Jabatan } from '@/generated/client'

export interface JabatanRepository {
  create(data: { unitId: string; bidangId?: string | null; namaJabatan: string; urutanTampilan?: number }): Promise<Jabatan>
  list(): Promise<Jabatan[]>
  findById(id: string): Promise<Jabatan | null>
  update(id: string, data: { unitId?: string; bidangId?: string | null; namaJabatan?: string; urutanTampilan?: number }): Promise<Jabatan>
  remove(id: string): Promise<{ id: string }>
}
