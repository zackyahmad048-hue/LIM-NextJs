// modules/safari/domain/panitia-safari-daerah.repository.ts

export type TingkatKepengurusan = 'PP' | 'BIDANG_PP' | 'PW' | 'PC'

export interface PanitiaSafariDaerahRecord {
  id: string
  kodeIndeks: string
  nama: string
  tingkat: TingkatKepengurusan
  parentId: string | null
  unitId: string | null
  createdById: string | null
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

export interface PanitiaSafariDaerahRepository {
  findMany(filter?: { tingkat?: TingkatKepengurusan; parentId?: string | null }): Promise<PanitiaSafariDaerahRecord[]>
  findById(id: string): Promise<PanitiaSafariDaerahRecord | null>
  findByKodeIndeks(kodeIndeks: string): Promise<PanitiaSafariDaerahRecord | null>
}
