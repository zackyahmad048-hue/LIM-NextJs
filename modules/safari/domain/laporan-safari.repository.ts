// modules/safari/domain/laporan-safari.repository.ts
// ADR-019 PR-6c-1: interface repository Laporan Safari I-V (tanpa Prisma).
// Satu interface generik berparameter jenis untuk kelima tabel; registry
// delegate ada di infrastructure.

import type {
  JenisLaporanSafari,
  LaporanFieldValues,
  LaporanSafariRow,
  LaporanSafariStatus,
} from './laporan-safari.types'

export interface LaporanSafariAuditDraft {
  userId: string
  action: string
  entity?: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export interface LaporanSafariListFilter {
  periode?: string
  panitiaSafariDaerahId?: string
  status?: LaporanSafariStatus
  page: number
  limit: number
}

export interface CreateLaporanSafariData {
  panitiaSafariDaerahId: string
  periode: string
  unitId: string
  createdById: string
  fields: LaporanFieldValues
}

export interface PanitiaInfo {
  id: string
  unitId: string | null
}

/** Agregat laporan terkirim per panitia dan jenis (sumber definisi "laporan lengkap" beranda). */
export interface LaporanTerkirimPerPanitia {
  panitiaSafariDaerahId: string
  jenis: JenisLaporanSafari
  jumlah: number
}

export interface LaporanSafariRepository {
  list(
    jenis: JenisLaporanSafari,
    filter: LaporanSafariListFilter,
  ): Promise<{ rows: LaporanSafariRow[]; total: number }>
  /** Satu agregat groupBy per jenis (tanpa limit): jumlah laporan DIKIRIM per panitia. */
  ringkasanTerkirimPerPanitia(): Promise<LaporanTerkirimPerPanitia[]>
  findById(jenis: JenisLaporanSafari, id: string): Promise<LaporanSafariRow | null>
  findByPanitiaPeriode(
    jenis: JenisLaporanSafari,
    panitiaSafariDaerahId: string,
    periode: string,
  ): Promise<LaporanSafariRow | null>
  create(
    jenis: JenisLaporanSafari,
    data: CreateLaporanSafariData,
    audit: LaporanSafariAuditDraft,
  ): Promise<LaporanSafariRow>
  /**
   * Update baris laporan. Default `DRAFT` (panitia); `DIKIRIM` dipakai pengelola
   * untuk memperbaiki laporan terkirim (audit before/after di pemanggil).
   */
  update(
    jenis: JenisLaporanSafari,
    id: string,
    fields: LaporanFieldValues,
    audit: LaporanSafariAuditDraft,
    status: LaporanSafariStatus,
  ): Promise<number>
  /** DRAFT -> DIKIRIM secara atomik (kondisi status DRAFT); jumlah baris terpengaruh. */
  markSent(
    jenis: JenisLaporanSafari,
    id: string,
    audit: LaporanSafariAuditDraft,
  ): Promise<number>
  deleteDraft(
    jenis: JenisLaporanSafari,
    id: string,
    audit: LaporanSafariAuditDraft,
  ): Promise<number>
  /** Hard delete laporan DIKIRIM dalam satu transaksi: tulis AuditLog dulu, lalu delete. */
  deleteSentWithAudit(
    jenis: JenisLaporanSafari,
    id: string,
    audit: LaporanSafariAuditDraft & { alasan: string },
  ): Promise<void>
  findPanitiaIdByUserId(userId: string): Promise<string | null>
  findPanitiaById(id: string): Promise<PanitiaInfo | null>
  recordAudit(audit: LaporanSafariAuditDraft & { entityId: string }): Promise<void>
}
