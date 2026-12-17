// modules/safari/application/laporan-safari.ts
// ADR-019 PR-6c-1: use case Laporan Safari I-V.
// Panitia hanya mengelola laporan panitianya (dari UserPanitia, dipaksa server);
// pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh atas nama panitia
// mana pun; PW/PC/PAC hanya membaca (cakupan ditegakkan RLS, bukan filter use case).
// Status final: DRAFT -> DIKIRIM; DIKIRIM tidak bisa diubah siapa pun. Koreksi
// salah kirim = hapus keras oleh OWNER/ADMIN_SEKRETARIAT dengan AuditLog satu transaksi.

import { ApiError } from '@/lib/api/errors'
import { fieldValuesOf, kirimSchemas } from '@/modules/safari/domain/laporan-safari.schema'
import type {
  LaporanSafariAuditDraft,
  LaporanSafariRepository,
  PanitiaInfo,
} from '@/modules/safari/domain/laporan-safari.repository'
import {
  LAPORAN_SAFARI_FIELDS,
  type JenisLaporanSafari,
  type LaporanFieldValues,
  type LaporanSafariRow,
} from '@/modules/safari/domain/laporan-safari.types'

export type LaporanSafariActor = {
  userId: string
  isPanitiaManager: boolean
  /** Hapus keras laporan (draft maupun terkirim): HANYA OWNER (ADR-019, Owner 17 Des 2026). */
  canDelete: boolean
  ipAddress?: string
}

export interface SimpanDraftInput {
  panitiaSafariDaerahId?: string
  periode: string
  fields: LaporanFieldValues
}

function entityName(jenis: JenisLaporanSafari): string {
  return `LaporanSafari${jenis}`
}

function auditFor(
  actor: LaporanSafariActor,
  action: string,
  metadata: Record<string, unknown>,
): LaporanSafariAuditDraft {
  return { userId: actor.userId, action, metadata, ipAddress: actor.ipAddress }
}

async function recordDenied(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  entityId: string,
  metadata: Record<string, unknown>,
) {
  try {
    await repo.recordAudit({
      userId: actor.userId,
      action: 'ACCESS_DENIED',
      entity: entityName(jenis),
      entityId,
      metadata,
      ipAddress: actor.ipAddress,
    })
  } catch {
    // Audit penolakan bersifat best-effort; jangan tutupi error FORBIDDEN.
  }
}

async function resolvePanitia(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  clientPanitiaId?: string,
): Promise<PanitiaInfo & { unitId: string }> {
  if (actor.isPanitiaManager) {
    if (!clientPanitiaId) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia wajib dipilih', 422)
    }
    const panitia = await repo.findPanitiaById(clientPanitiaId)
    if (!panitia) throw new ApiError('NOT_FOUND', 'Panitia tidak ditemukan', 404)
    if (!panitia.unitId) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
    }
    return { id: panitia.id, unitId: panitia.unitId }
  }

  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (!mappedPanitiaId) {
    await recordDenied(repo, actor, jenis, clientPanitiaId ?? actor.userId, {
      reason: 'akun tidak terpetakan ke panitia',
    })
    throw new ApiError('FORBIDDEN', 'Akun ini tidak terpetakan ke panitia Safari Daerah', 403)
  }
  const panitia = await repo.findPanitiaById(mappedPanitiaId)
  if (!panitia?.unitId) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
  }
  return { id: panitia.id, unitId: panitia.unitId }
}

function cleanFields(jenis: JenisLaporanSafari, fields: LaporanFieldValues): LaporanFieldValues {
  const clean: LaporanFieldValues = {}
  for (const field of LAPORAN_SAFARI_FIELDS[jenis]) {
    const value = fields[field.name]
    if (value !== undefined) clean[field.name] = value
  }
  return clean
}

export async function listLaporan(
  repo: LaporanSafariRepository,
  jenis: JenisLaporanSafari,
  filter: { periode?: string; panitiaSafariDaerahId?: string; status?: import('@/modules/safari/domain/laporan-safari.types').LaporanSafariStatus; page: number; limit: number },
): Promise<{ rows: LaporanSafariRow[]; total: number }> {
  return repo.list(jenis, filter)
}

export async function getLaporan(
  repo: LaporanSafariRepository,
  jenis: JenisLaporanSafari,
  id: string,
): Promise<LaporanSafariRow> {
  const row = await repo.findById(jenis, id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Laporan tidak ditemukan', 404)
  }
  return row
}

export async function simpanDraft(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  input: SimpanDraftInput,
): Promise<LaporanSafariRow> {
  const panitia = await resolvePanitia(repo, actor, jenis, input.panitiaSafariDaerahId)
  const fields = cleanFields(jenis, input.fields)

  const existing = await repo.findByPanitiaPeriode(jenis, panitia.id, input.periode)
  if (existing) {
    if (existing.status === 'DIKIRIM') {
      // Locked: panitia tidak boleh menyentuh laporan terkirim. Pengelola boleh
      // memperbaiki (CRU) dengan audit before/after.
      if (!actor.isPanitiaManager) {
        throw new ApiError('CONFLICT', 'Laporan sudah dikirim dan tidak dapat diubah', 409)
      }
      const before = snapshotOf(existing)
      const updated = await repo.update(
        jenis,
        existing.id,
        fields,
        auditFor(actor, 'LAPORAN_SAFARI_UPDATED_SENT', {
          before,
          after: { ...before, ...fields },
        }),
        'DIKIRIM',
      )
      if (updated === 0) {
        throw new ApiError('CONFLICT', 'Laporan sudah dikirim dan tidak dapat diubah', 409)
      }
      return getLaporan(repo, jenis, existing.id)
    }
    const updated = await repo.update(
      jenis,
      existing.id,
      fields,
      auditFor(actor, 'LAPORAN_SAFARI_UPDATED', {
        panitiaSafariDaerahId: panitia.id,
        periode: input.periode,
      }),
      'DRAFT',
    )
    if (updated === 0) {
      throw new ApiError('CONFLICT', 'Laporan sudah dikirim dan tidak dapat diubah', 409)
    }
    return getLaporan(repo, jenis, existing.id)
  }

  return repo.create(
    jenis,
    {
      panitiaSafariDaerahId: panitia.id,
      periode: input.periode,
      unitId: panitia.unitId,
      createdById: actor.userId,
      fields,
    },
    auditFor(actor, 'LAPORAN_SAFARI_CREATED', {
      panitiaSafariDaerahId: panitia.id,
      periode: input.periode,
    }),
  )
}

async function assertCanManageRow(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  row: LaporanSafariRow,
) {
  if (actor.isPanitiaManager) return
  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (mappedPanitiaId !== row.panitiaSafariDaerahId) {
    await recordDenied(repo, actor, jenis, row.id, {
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
      reason: 'bukan panitia pemilik laporan',
    })
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengelola laporan panitia Anda', 403)
  }
}

export async function kirimLaporan(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  id: string,
): Promise<LaporanSafariRow> {
  const row = await getLaporan(repo, jenis, id)
  await assertCanManageRow(repo, actor, jenis, row)
  if (row.status === 'DIKIRIM') {
    throw new ApiError('CONFLICT', 'Laporan sudah dikirim', 409)
  }

  const parsed = kirimSchemas[jenis].safeParse(fieldValuesOf(jenis, row))
  if (!parsed.success) {
    const first = parsed.error.issues[0]
    throw new ApiError(
      'VALIDATION_ERROR',
      first ? `Tidak dapat dikirim: ${first.path.join('.')} — ${first.message}` : 'Semua field wajib diisi untuk dikirim',
      422,
    )
  }

  const sent = await repo.markSent(
    jenis,
    id,
    auditFor(actor, 'LAPORAN_SAFARI_SEND', {
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
      periode: row.periode,
    }),
  )
  if (sent === 0) {
    throw new ApiError('CONFLICT', 'Laporan sudah dikirim', 409)
  }
  return getLaporan(repo, jenis, id)
}

export async function hapusDraft(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  id: string,
): Promise<{ id: string }> {
  const row = await getLaporan(repo, jenis, id)
  if (!actor.canDelete) {
    await recordDenied(repo, actor, jenis, id, { reason: 'hapus draft hanya OWNER' })
    throw new ApiError('FORBIDDEN', 'Hanya OWNER yang dapat menghapus laporan', 403)
  }
  if (row.status === 'DIKIRIM') {
    throw new ApiError('CONFLICT', 'Laporan sudah dikirim; gunakan hapus laporan terkirim', 409)
  }
  const deleted = await repo.deleteDraft(
    jenis,
    id,
    auditFor(actor, 'LAPORAN_SAFARI_DRAFT_DELETED', {
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
      periode: row.periode,
    }),
  )
  if (deleted === 0) {
    throw new ApiError('NOT_FOUND', 'Laporan tidak ditemukan', 404)
  }
  return { id }
}

function snapshotOf(row: LaporanSafariRow): Record<string, unknown> {
  const snapshot: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(row)) {
    snapshot[key] = value instanceof Date ? value.toISOString() : value
  }
  return snapshot
}

export async function hapusTerkirim(
  repo: LaporanSafariRepository,
  actor: LaporanSafariActor,
  jenis: JenisLaporanSafari,
  id: string,
  alasan: string,
): Promise<{ id: string }> {
  if (!actor.canDelete) {
    await recordDenied(repo, actor, jenis, id, { reason: 'hapus terkirim hanya OWNER' })
    throw new ApiError('FORBIDDEN', 'Hanya OWNER yang dapat menghapus laporan terkirim', 403)
  }
  const alasanBersih = alasan.trim()
  if (alasanBersih.length < 10) {
    throw new ApiError('VALIDATION_ERROR', 'Alasan wajib diisi minimal 10 karakter', 422)
  }
  const row = await getLaporan(repo, jenis, id)
  if (row.status === 'DRAFT') {
    throw new ApiError('CONFLICT', 'Laporan masih draft; gunakan hapus draft', 409)
  }
  await repo.deleteSentWithAudit(jenis, id, {
    userId: actor.userId,
    action: 'LAPORAN_SAFARI_DELETE_DIKIRIM',
    entity: entityName(jenis),
    metadata: { alasan: alasanBersih, snapshot: snapshotOf(row) },
    ipAddress: actor.ipAddress,
    alasan: alasanBersih,
  })
  return { id }
}
