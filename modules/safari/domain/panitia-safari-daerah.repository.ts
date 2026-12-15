// modules/safari/domain/panitia-safari-daerah.repository.ts

export type TingkatKepengurusan = 'PP' | 'BIDANG_PP' | 'PW' | 'PC'

export interface PanitiaSafariDaerahRecord {
  id: string
  kodeIndeks: string
  nama: string
  tingkat: TingkatKepengurusan
  parentId: string | null
  unitId: string | null
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

export interface PanitiaUnitInfo {
  id: string
  tingkat: 'PP' | 'PW' | 'PC' | null
}

export interface PanitiaAuditDraft {
  userId: string
  action: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export interface CreatePanitiaData {
  nama: string
  kodeIndeks: string
  unitId: string
  tingkat: TingkatKepengurusan
}

export interface UpdatePanitiaData {
  nama?: string
  kodeIndeks?: string
}

export interface PanitiaSafariDaerahRepository {
  findMany(filter?: { tingkat?: TingkatKepengurusan; parentId?: string | null }): Promise<PanitiaSafariDaerahRecord[]>
  /** Semua baris termasuk soft-delete (untuk daftar dengan filter status). */
  findManyAll(filter?: { tingkat?: TingkatKepengurusan }): Promise<PanitiaSafariDaerahRecord[]>
  findById(id: string): Promise<PanitiaSafariDaerahRecord | null>
  findByKodeIndeks(kodeIndeks: string): Promise<PanitiaSafariDaerahRecord | null>
  findByUnitId(unitId: string): Promise<PanitiaSafariDaerahRecord | null>
  findUnitById(unitId: string): Promise<PanitiaUnitInfo | null>
  findUnitIdsByUserId(userId: string): Promise<string[]>
  create(data: CreatePanitiaData, audit: PanitiaAuditDraft): Promise<PanitiaSafariDaerahRecord>
  update(id: string, data: UpdatePanitiaData, audit: PanitiaAuditDraft): Promise<PanitiaSafariDaerahRecord>
  restore(id: string, audit: PanitiaAuditDraft): Promise<PanitiaSafariDaerahRecord>
  deactivate(id: string, audit: PanitiaAuditDraft): Promise<PanitiaSafariDaerahRecord>
  recordAudit(audit: PanitiaAuditDraft & { entityId: string }): Promise<void>
}
