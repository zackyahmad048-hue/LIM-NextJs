// modules/safari/application/jurnal-safari.ts
// ADR-019 PR-6c-2: use case Jurnal E-Jurnal (langsung kirim, terkunci).
// Delegasi hanya menulis jurnal sendiri dan tidak bisa mengedit setelah tersimpan
// (RLS PR-6b-3 + trigger). Pengelola boleh create/read/update; hapus hanya
// OWNER/ADMIN_SEKRETARIAT dengan AuditLog + snapshot dalam satu transaksi.

import { ApiError } from '@/lib/api/errors'
import { validasiTanggalRamadanCepat } from '@/modules/safari/domain/ramadan-validation'
import { konsistensiJurnalIssues } from '@/modules/safari/domain/jurnal-safari.schema'
import { DEPENDEN_JURNAL } from '@/modules/safari/domain/jurnal-safari.fields'
import type {
  JurnalListRow,
  JurnalRosterFilter,
  JurnalRosterRow,
  JurnalSafariAuditDraft,
  JurnalSafariRepository,
  JurnalSafariRecord,
} from '@/modules/safari/domain/jurnal-safari.repository'
import type {
  HapusJurnalInput,
  KirimJurnalData,
  KirimJurnalInput,
  PerbaikiJurnalData,
  PerbaikiJurnalInput,
} from '@/modules/safari/domain/jurnal-safari.schema'

export type JurnalActor = {
  userId: string
  role: string
  isPanitiaManager: boolean
  /** Hapus keras jurnal: HANYA OWNER (ADR-019, Owner 17 Des 2026). */
  canDelete: boolean
  ipAddress?: string
}

const ENTITY = 'JurnalHarianSafari'

function auditFor(actor: JurnalActor, action: string, metadata: Record<string, unknown>): JurnalSafariAuditDraft {
  return { userId: actor.userId, action, entity: ENTITY, metadata, ipAddress: actor.ipAddress }
}

async function recordDenied(
  repo: JurnalSafariRepository,
  actor: JurnalActor,
  entityId: string,
  metadata: Record<string, unknown>,
) {
  try {
    await repo.recordAudit({
      userId: actor.userId,
      action: 'ACCESS_DENIED',
      entity: ENTITY,
      entityId,
      metadata,
      ipAddress: actor.ipAddress,
    })
  } catch {
    // Audit penolakan bersifat best-effort.
  }
}

/**
 * `adaKendala` diturunkan server dari teks kendala (rancangan Owner 17 Des 2026):
 * '-' atau 'tidak ada' berarti tidak ada kendala, selain itu berarti ada.
 */
export function adaKendalaDariTeks(teks: string | null | undefined): boolean {
  const t = (teks ?? '').trim().toLowerCase()
  return t !== '' && t !== '-' && t !== 'tidak ada'
}

/** Normalisasi ke tengah malam UTC dari komponen tanggal UTC (konsisten di semua TZ server). */
export function normalisasiTanggalUtc(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
}

/** Hari ini dalam WIB sebagai tengah malam UTC, eksplisit via Intl timeZone. */
export function hariIniWibUtc(instant: Date = new Date()): Date {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant).split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function dateOnly(d: Date): Date {
  return normalisasiTanggalUtc(d)
}

function snapshotOf(row: JurnalSafariRecord): Record<string, unknown> {
  const snapshot: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(row)) {
    snapshot[key] = value instanceof Date ? value.toISOString() : value
  }
  return snapshot
}

export async function kirimJurnal(
  repo: JurnalSafariRepository,
  actor: JurnalActor,
  input: KirimJurnalInput,
): Promise<JurnalSafariRecord> {
  let delegasiId: string
  if (actor.isPanitiaManager) {
    if (!input.delegasiId) {
      throw new ApiError('VALIDATION_ERROR', 'Delegasi wajib dipilih', 422)
    }
    delegasiId = input.delegasiId
  } else if (actor.role === 'DELEGASI_SAFARI_DAERAH') {
    const delegasi = await repo.findDelegasiByUserId(actor.userId)
    if (!delegasi) {
      await recordDenied(repo, actor, actor.userId, { reason: 'delegasi tidak ditemukan untuk user' })
      throw new ApiError('FORBIDDEN', 'Akun Anda tidak terhubung ke delegasi safari', 403)
    }
    delegasiId = delegasi.id
  } else {
    await recordDenied(repo, actor, input.delegasiId ?? actor.userId, { reason: 'peran tidak boleh menulis jurnal' })
    throw new ApiError('FORBIDDEN', 'Hanya delegasi atau pengelola yang dapat mengisi jurnal', 403)
  }

  const delegasi = await repo.findDelegasiById(delegasiId)
  if (!delegasi || delegasi.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  }
  if (delegasi.status !== 'AKTIF') {
    throw new ApiError('CONFLICT', 'Delegasi tidak aktif', 409)
  }

  const tanggal = dateOnly(input.tanggal)
  const validasi = validasiTanggalRamadanCepat(tanggal)
  if (!validasi.valid) {
    throw new ApiError('VALIDATION_ERROR', validasi.error || 'Tanggal jurnal tidak valid', 422)
  }
  if (!actor.isPanitiaManager && tanggal > hariIniWibUtc()) {
    throw new ApiError('VALIDATION_ERROR', 'Tanggal jurnal tidak boleh di masa depan', 422)
  }

  const fields: Record<string, unknown> = { ...input }
  delete fields.delegasiId
  delete fields.tanggal
  const data: KirimJurnalData = {
    ...(fields as Omit<KirimJurnalInput, 'delegasiId'>),
    adaKendala: adaKendalaDariTeks(input.kendalaCatatan),
    delegasiId,
    tanggal,
  }
  return repo.create(
    { ...data, createdById: actor.userId },
    auditFor(actor, 'JURNAL_SAFARI_CREATED', { delegasiId, tanggal: tanggal.toISOString() }),
  )
}

export async function perbaikiJurnal(
  repo: JurnalSafariRepository,
  actor: JurnalActor,
  id: string,
  input: PerbaikiJurnalInput,
): Promise<JurnalSafariRecord> {
  const row = await repo.findById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan', 404)
  }
  if (!actor.isPanitiaManager) {
    await recordDenied(repo, actor, id, { reason: 'perbaiki jurnal hanya pengelola' })
    throw new ApiError('FORBIDDEN', 'Hanya pengelola yang dapat memperbaiki jurnal', 403)
  }
  // Normalisasi pengosongan: null dan '' berarti kosongkan (-> NULL); undefined = tidak diubah.
  const cleaned: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(input)) {
    if (v === undefined) continue
    cleaned[k] = v === '' ? null : v
  }
  // Aturan produk: melepas centang kegiatan juga mengosongkan isi turunannya,
  // supaya jurnal tidak kontradiktif ("tidak dilaksanakan" tapi isinya masih ada).
  for (const [flag, fields] of Object.entries(DEPENDEN_JURNAL)) {
    if (cleaned[flag] !== false) continue
    for (const field of fields) cleaned[field] = null
  }
  const merged = { ...row, ...cleaned } as unknown as Record<string, unknown>
  cleaned.adaKendala = adaKendalaDariTeks(merged.kendalaCatatan as string | null | undefined)
  const issues = konsistensiJurnalIssues(merged as Parameters<typeof konsistensiJurnalIssues>[0])
  if (issues.length > 0) {
    throw new ApiError('VALIDATION_ERROR', `Tidak dapat disimpan: ${issues[0].path} — ${issues[0].message}`, 422)
  }
  const after: Record<string, unknown> = { ...snapshotOf(row), ...cleaned }
  const updated = await repo.update(
    id,
    cleaned as PerbaikiJurnalData,
    auditFor(actor, 'JURNAL_SAFARI_UPDATED', { before: snapshotOf(row), after }),
  )
  if (updated === 0) {
    throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan', 404)
  }
  const fresh = await repo.findById(id)
  if (!fresh) throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan', 404)
  return fresh
}

export async function hapusJurnal(
  repo: JurnalSafariRepository,
  actor: JurnalActor,
  id: string,
  input: HapusJurnalInput,
): Promise<{ id: string }> {
  if (!actor.canDelete) {
    await recordDenied(repo, actor, id, { reason: 'hapus jurnal hanya OWNER' })
    throw new ApiError('FORBIDDEN', 'Hanya OWNER yang dapat menghapus jurnal', 403)
  }
  if (input.alasan.trim().length < 10) {
    throw new ApiError('VALIDATION_ERROR', 'Alasan wajib diisi minimal 10 karakter', 422)
  }
  const row = await repo.findById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan', 404)
  }
  await repo.deleteWithAudit(id, {
    userId: actor.userId,
    action: 'JURNAL_SAFARI_DELETE',
    entity: ENTITY,
    metadata: { alasan: input.alasan, snapshot: snapshotOf(row) },
    ipAddress: actor.ipAddress,
    alasan: input.alasan,
  })
  return { id }
}

export async function listJurnal(
  repo: JurnalSafariRepository,
  filter: {
    dari?: Date
    sampai?: Date
    delegasiId?: string
    panitiaSafariDaerahId?: string
    page: number
    limit: number
  },
): Promise<{ rows: JurnalListRow[]; total: number }> {
  return repo.list(filter)
}

/**
 * Roster pengisian jurnal (delegasi aktif x tanggal Ramadan). Selalu dalam
 * cakupan RLS: baris delegasi yang tidak terlihat tidak muncul.
 */
export async function rosterJurnal(
  repo: JurnalSafariRepository,
  filter: JurnalRosterFilter,
): Promise<JurnalRosterRow[]> {
  return repo.listRoster(filter)
}

export async function getJurnal(
  repo: JurnalSafariRepository,
  id: string,
): Promise<JurnalSafariRecord> {
  const row = await repo.findById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Jurnal tidak ditemukan', 404)
  }
  return row
}

export async function daftarBelumMengisi(
  repo: JurnalSafariRepository,
  actor: JurnalActor,
  tanggal: Date,
) {
  if (actor.isPanitiaManager) {
    return repo.listBelumMengisi(dateOnly(tanggal))
  }
  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (mappedPanitiaId) {
    return repo.listBelumMengisi(dateOnly(tanggal), mappedPanitiaId)
  }
  await recordDenied(repo, actor, actor.userId, { reason: 'daftar belum mengisi hanya pengelola/panitia' })
  throw new ApiError('FORBIDDEN', 'Hanya pengelola atau panitia yang dapat melihat daftar belum mengisi', 403)
}
