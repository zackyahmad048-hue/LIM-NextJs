// modules/safari/domain/jurnal-safari.repository.ts
// ADR-019 PR-6c-2: interface repository Jurnal E-Jurnal (tanpa Prisma).
import type { JurnalHarianSafariRecord } from './delegasi-safari.repository'
import type { KirimJurnalInput, PerbaikiJurnalInput } from './jurnal-safari.schema'

export type JurnalSafariRecord = JurnalHarianSafariRecord

export interface JurnalSafariAuditDraft {
  userId: string
  action: string
  entity?: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export interface DelegasiRingkas {
  id: string
  userId: string
  panitiaSafariDaerahId: string | null
  namaLengkap: string
  status: string
  deletedAt: Date | null
}

export interface JurnalBelumMengisi {
  delegasiId: string
  namaLengkap: string
  panitiaSafariDaerahId: string | null
}

export interface JurnalSafariRepository {
  create(
    data: Omit<KirimJurnalInput, 'delegasiId'> & { delegasiId: string; createdById: string },
    audit: JurnalSafariAuditDraft,
  ): Promise<JurnalSafariRecord>
  findById(id: string): Promise<JurnalSafariRecord | null>
  update(
    id: string,
    fields: PerbaikiJurnalInput,
    audit: JurnalSafariAuditDraft,
  ): Promise<number>
  deleteWithAudit(
    id: string,
    audit: JurnalSafariAuditDraft & { alasan: string },
  ): Promise<void>
  list(filter: {
    dari?: Date
    sampai?: Date
    delegasiId?: string
    page: number
    limit: number
  }): Promise<{ rows: JurnalSafariRecord[]; total: number }>
  findDelegasiById(id: string): Promise<DelegasiRingkas | null>
  findDelegasiByUserId(userId: string): Promise<DelegasiRingkas | null>
  findPanitiaIdByUserId(userId: string): Promise<string | null>
  listBelumMengisi(tanggal: Date, panitiaSafariDaerahId?: string): Promise<JurnalBelumMengisi[]>
  recordAudit(audit: JurnalSafariAuditDraft & { entityId: string }): Promise<void>
}
