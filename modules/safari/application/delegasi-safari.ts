// modules/safari/application/delegasi-safari.ts
// ADR-019 PR-6c-2: use case Delegasi Safari (kepemilikan panitia dipaksa server).
// Panitia mengelola delegasi panitianya; pengelola semua; delegasi hanya baca barisnya.

import { randomBytes } from 'node:crypto'
import { ApiError } from '@/lib/api/errors'
import type {
  DelegasiAuditDraft,
  DelegasiRepository,
  DelegasiSafariRecord,
  HasilAkunDelegasi,
} from '@/modules/safari/domain/delegasi-safari.repository'
import type {
  CreateDelegasiInput,
  CreateDelegasiDenganAkunInput,
  UpdateDelegasiInput,
} from '@/modules/safari/domain/delegasi-safari.schema'

export type DelegasiActor = {
  userId: string
  role: string
  isPanitiaManager: boolean
  ipAddress?: string
}

const ENTITY = 'DelegasiSafari'

function auditFor(actor: DelegasiActor, action: string, metadata: Record<string, unknown>): DelegasiAuditDraft {
  return { userId: actor.userId, action, metadata, ipAddress: actor.ipAddress }
}

async function recordDenied(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  entityId: string,
  metadata: Record<string, unknown>,
) {
  try {
    await repo.recordAudit({
      userId: actor.userId,
      action: 'ACCESS_DENIED',
      entityId,
      metadata,
      ipAddress: actor.ipAddress,
    })
  } catch {
    // Audit penolakan bersifat best-effort.
  }
}

async function resolvePanitia(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  clientPanitiaId?: string,
  entityIdForAudit?: string,
): Promise<{ id: string; unitId: string }> {
  if (actor.isPanitiaManager) {
    if (!clientPanitiaId) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia wajib dipilih', 422)
    }
    const panitia = await repo.findPanitiaById(clientPanitiaId)
    if (!panitia) throw new ApiError('NOT_FOUND', 'Panitia tidak ditemukan', 404)
    if (panitia.deletedAt) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia sudah tidak aktif', 422)
    }
    if (!panitia.unitId) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
    }
    return { id: panitia.id, unitId: panitia.unitId }
  }

  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (!mappedPanitiaId) {
    await recordDenied(repo, actor, entityIdForAudit ?? actor.userId, {
      entity: ENTITY,
      reason: 'akun tidak terpetakan ke panitia',
    })
    throw new ApiError('FORBIDDEN', 'Akun ini tidak terpetakan ke panitia Safari Daerah', 403)
  }
  const panitia = await repo.findPanitiaById(mappedPanitiaId)
  if (panitia?.deletedAt) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia sudah tidak aktif', 422)
  }
  if (!panitia?.unitId) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
  }
  return { id: panitia.id, unitId: panitia.unitId }
}

async function assertCanManageDelegasi(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  row: DelegasiSafariRecord,
) {
  if (actor.isPanitiaManager) return
  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (!mappedPanitiaId || mappedPanitiaId !== row.panitiaSafariDaerahId) {
    await recordDenied(repo, actor, row.id, {
      entity: ENTITY,
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
      reason: 'bukan panitia pemilik delegasi',
    })
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengelola delegasi panitia Anda', 403)
  }
}

export async function createDelegasiSafari(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  input: CreateDelegasiInput,
): Promise<DelegasiSafariRecord> {
  const targetUser = await repo.findUserById(input.userId)
  if (!targetUser) {
    throw new ApiError('NOT_FOUND', 'User tidak ditemukan', 404)
  }
  if (targetUser.deletedAt) {
    throw new ApiError('VALIDATION_ERROR', 'User sudah tidak aktif', 422)
  }
  if (targetUser.role !== 'DELEGASI_SAFARI_DAERAH') {
    throw new ApiError('VALIDATION_ERROR', 'User harus berrole DELEGASI_SAFARI_DAERAH', 422)
  }
  const existingDelegasi = await repo.findActiveDelegasiByUserId(input.userId)
  if (existingDelegasi) {
    throw new ApiError('CONFLICT', 'Akun sudah menjadi delegasi', 409)
  }

  const panitia = await resolvePanitia(repo, actor, input.panitiaSafariDaerahId)
  const { panitiaSafariDaerahId: _client, ...rest } = input
  void _client
  return repo.createDelegasiSafari(
    {
      ...rest,
      panitiaSafariDaerahId: panitia.id,
      unitId: panitia.unitId,
      createdById: actor.userId,
    },
    auditFor(actor, 'DELEGASI_SAFARI_CREATED', {
      panitiaSafariDaerahId: panitia.id,
      userId: input.userId,
    }),
  )
}

/** Kata sandi sementara acak (>=8 karakter, base64url); hanya ditampilkan sekali oleh action. */
function kataSandiSementara(): string {
  return randomBytes(9).toString('base64url')
}

/**
 * ADR-019: satu langkah — akun User (role DELEGASI_SAFARI_DAERAH dipaksa server)
 * + DelegasiSafari dibuat atomik oleh repo. Password acak dikembalikan sekali,
 * tidak pernah masuk audit/log.
 */
export async function buatDelegasiDenganAkun(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  input: CreateDelegasiDenganAkunInput,
): Promise<HasilAkunDelegasi & { temporaryPassword: string }> {
  const panitia = await resolvePanitia(repo, actor, input.panitiaSafariDaerahId)
  const temporaryPassword = kataSandiSementara()
  const { email, panitiaSafariDaerahId: _klien, ...profilDelegasi } = input
  void _klien
  const hasil = await repo.createDelegasiDenganAkun(
    {
      akun: { email, nama: profilDelegasi.namaLengkap, password: temporaryPassword },
      delegasi: {
        ...profilDelegasi,
        panitiaSafariDaerahId: panitia.id,
        unitId: panitia.unitId,
        createdById: actor.userId,
      },
    },
    auditFor(actor, 'DELEGASI_AKUN_DIBUAT', { panitiaSafariDaerahId: panitia.id, email }),
  )
  return { ...hasil, temporaryPassword }
}

/**
 * ADR-019: reset sandi delegasi oleh panitia pemilik / pengelola. Sandi acak baru
 * dibuat server, ditampilkan sekali oleh action; sesi target dicabut dan flag
 * wajib-ganti-sandi aktif. Audit `DELEGASI_SANDI_RESET` tanpa sandi, satu transaksi.
 */
export async function resetSandiDelegasi(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  delegasiId: string,
): Promise<{ email: string; temporaryPassword: string }> {
  const row = await repo.findDelegasiById(delegasiId)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  }
  await assertCanManageDelegasi(repo, actor, row)

  const target = await repo.findUserById(row.userId)
  if (!target || target.deletedAt) {
    throw new ApiError('NOT_FOUND', 'User tidak ditemukan', 404)
  }
  if (target.role !== 'DELEGASI_SAFARI_DAERAH') {
    throw new ApiError('VALIDATION_ERROR', 'User harus berrole DELEGASI_SAFARI_DAERAH', 422)
  }

  const temporaryPassword = kataSandiSementara()
  await repo.resetSandiDelegasi(
    row.userId,
    row.id,
    temporaryPassword,
    auditFor(actor, 'DELEGASI_SANDI_RESET', { panitiaSafariDaerahId: row.panitiaSafariDaerahId }),
  )
  return { email: target.email, temporaryPassword }
}

export async function updateDelegasiSafari(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  id: string,
  input: UpdateDelegasiInput,
): Promise<DelegasiSafariRecord> {
  const row = await repo.findDelegasiById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  }
  await assertCanManageDelegasi(repo, actor, row)

  const { panitiaSafariDaerahId, ...rest } = input
  let unitId: string | undefined
  if (panitiaSafariDaerahId && panitiaSafariDaerahId !== row.panitiaSafariDaerahId) {
    if (!actor.isPanitiaManager) {
      await recordDenied(repo, actor, id, { entity: ENTITY, reason: 'pindah panitia hanya pengelola' })
      throw new ApiError('FORBIDDEN', 'Hanya pengelola yang dapat memindahkan delegasi ke panitia lain', 403)
    }
    const panitia = await repo.findPanitiaById(panitiaSafariDaerahId)
    if (!panitia) throw new ApiError('NOT_FOUND', 'Panitia tidak ditemukan', 404)
    if (panitia.deletedAt) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia sudah tidak aktif', 422)
    }
    if (!panitia.unitId) {
      throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
    }
    unitId = panitia.unitId
  }

  return repo.updateDelegasiSafari(
    id,
    {
      ...rest,
      ...(panitiaSafariDaerahId ? { panitiaSafariDaerahId } : {}),
      ...(unitId ? { unitId } : {}),
    },
    auditFor(actor, 'DELEGASI_SAFARI_UPDATED', {
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
    }),
  )
}

export async function softDeleteDelegasiSafari(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  id: string,
): Promise<{ id: string }> {
  const row = await repo.findDelegasiById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  }
  await assertCanManageDelegasi(repo, actor, row)
  await repo.softDeleteDelegasiSafari(
    id,
    auditFor(actor, 'DELEGASI_SAFARI_DELETED', {
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
    }),
  )
  return { id }
}

export async function getDelegasiSafari(
  repo: DelegasiRepository,
  actor: DelegasiActor,
  id: string,
): Promise<DelegasiSafariRecord> {
  const row = await repo.findDelegasiById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  }
  if (actor.role === 'DELEGASI_SAFARI_DAERAH' && row.userId !== actor.userId) {
    await recordDenied(repo, actor, id, { entity: ENTITY, reason: 'delegasi membaca delegasi lain' })
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat melihat data delegasi Anda', 403)
  }
  return row
}

export async function listDelegasiSafari(
  repo: DelegasiRepository,
  filter: { panitiaSafariDaerahId?: string; status?: string; page: number; limit: number },
): Promise<{ rows: DelegasiSafariRecord[]; total: number }> {
  return repo.listDelegasiSafari(filter)
}

export async function listKandidatUserDelegasi(repo: DelegasiRepository) {
  return repo.listKandidatUserDelegasi()
}
