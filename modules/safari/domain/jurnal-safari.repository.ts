// modules/safari/domain/jurnal-safari.repository.ts
// ADR-019 PR-6c-2: interface repository Jurnal E-Jurnal (tanpa Prisma).
import type { JurnalHarianSafariRecord } from './delegasi-safari.repository'
import type { KirimJurnalData, PerbaikiJurnalData } from './jurnal-safari.schema'

export type JurnalSafariRecord = JurnalHarianSafariRecord

/** Baris tabel jurnal: record jurnal + nama delegasi (untuk kolom tabel). */
export interface JurnalListRow extends JurnalSafariRecord {
  delegasiNama: string
}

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

/** Baris roster: delegasi aktif + jurnal yang sudah diisi per tanggal. */
export interface JurnalRosterRow {
  delegasiId: string
  namaLengkap: string
  panitiaSafariDaerahId: string | null
  /** Tanggal (yyyy-mm-dd) -> id jurnal yang sudah diisi delegasi tersebut. */
  jurnal: Record<string, string>
}

export interface JurnalRosterFilter {
  dari: Date
  sampai: Date
  panitiaSafariDaerahId?: string
  delegasiId?: string
}

export interface JurnalBelumMengisi {
  delegasiId: string
  namaLengkap: string
  panitiaSafariDaerahId: string | null
}

export interface JurnalSafariRepository {
  create(
    data: Omit<KirimJurnalData, 'delegasiId'> & { delegasiId: string; createdById: string },
    audit: JurnalSafariAuditDraft,
  ): Promise<JurnalSafariRecord>
  findById(id: string): Promise<JurnalSafariRecord | null>
  update(
    id: string,
    fields: PerbaikiJurnalData,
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
    panitiaSafariDaerahId?: string
    page: number
    limit: number
  }): Promise<{ rows: JurnalListRow[]; total: number }>
  /** Roster pengisian jurnal: delegasi aktif + tanggal yang sudah diisi (satu query). */
  listRoster(filter: JurnalRosterFilter): Promise<JurnalRosterRow[]>
  findDelegasiById(id: string): Promise<DelegasiRingkas | null>
  findDelegasiByUserId(userId: string): Promise<DelegasiRingkas | null>
  findPanitiaIdByUserId(userId: string): Promise<string | null>
  listBelumMengisi(tanggal: Date, panitiaSafariDaerahId?: string): Promise<JurnalBelumMengisi[]>
  recordAudit(audit: JurnalSafariAuditDraft & { entityId: string }): Promise<void>
}
