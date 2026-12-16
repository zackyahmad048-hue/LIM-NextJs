// modules/safari/application/user-panitia.ts
// ADR-019 PR-6c-2: admin pemetaan User <-> Panitia. Hanya OWNER/ADMIN_SEKRETARIAT
// (isOwnerOrSekretariat, lebih ketat dari RLS). Satu user satu panitia; satu panitia
// boleh banyak akun.

import { ApiError } from '@/lib/api/errors'
import type {
  UserPanitiaAuditDraft,
  UserPanitiaRecord,
  UserPanitiaRepository,
} from '@/modules/safari/domain/user-panitia.repository'
import type { LepasTautanInput, TautkanAkunInput } from '@/modules/safari/domain/user-panitia.schema'

export type UserPanitiaActor = {
  userId: string
  canLink: boolean
  ipAddress?: string
}

function auditFor(actor: UserPanitiaActor, action: string, metadata: Record<string, unknown>): UserPanitiaAuditDraft {
  return { userId: actor.userId, action, metadata, ipAddress: actor.ipAddress }
}

async function recordDenied(
  repo: UserPanitiaRepository,
  actor: UserPanitiaActor,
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

async function assertCanLink(
  repo: UserPanitiaRepository,
  actor: UserPanitiaActor,
  entityId: string,
) {
  if (!actor.canLink) {
    await recordDenied(repo, actor, entityId, { reason: 'tautkan akun hanya OWNER/ADMIN_SEKRETARIAT' })
    throw new ApiError('FORBIDDEN', 'Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat mengelola tautan akun panitia', 403)
  }
}

export async function tautkanAkunKePanitia(
  repo: UserPanitiaRepository,
  actor: UserPanitiaActor,
  input: TautkanAkunInput,
): Promise<UserPanitiaRecord> {
  await assertCanLink(repo, actor, input.userId)

  const user = await repo.findUserById(input.userId)
  if (!user) throw new ApiError('NOT_FOUND', 'User tidak ditemukan', 404)
  if (user.deletedAt) {
    throw new ApiError('VALIDATION_ERROR', 'User sudah tidak aktif', 422)
  }
  if (user.role !== 'PANITIA_SAFARI_DAERAH') {
    throw new ApiError('VALIDATION_ERROR', 'User harus berrole PANITIA_SAFARI_DAERAH', 422)
  }

  const panitia = await repo.findPanitiaById(input.panitiaSafariDaerahId)
  if (!panitia) throw new ApiError('NOT_FOUND', 'Panitia tidak ditemukan', 404)
  if (panitia.deletedAt) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia sudah tidak aktif', 422)
  }

  const existing = await repo.findLinkByUserId(input.userId)
  if (existing) {
    throw new ApiError('CONFLICT', 'Akun sudah tertaut ke panitia; lepas tautan terlebih dahulu', 409)
  }

  return repo.link(
    { userId: input.userId, panitiaSafariDaerahId: input.panitiaSafariDaerahId },
    auditFor(actor, 'USER_PANITIA_LINKED', {
      targetUserId: input.userId,
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
    }),
  )
}

export async function lepasTautanAkun(
  repo: UserPanitiaRepository,
  actor: UserPanitiaActor,
  input: LepasTautanInput,
): Promise<{ userId: string }> {
  await assertCanLink(repo, actor, input.userId)
  const existing = await repo.findLinkByUserId(input.userId)
  if (!existing) {
    throw new ApiError('NOT_FOUND', 'Tautan akun tidak ditemukan', 404)
  }
  await repo.unlink(
    input.userId,
    auditFor(actor, 'USER_PANITIA_UNLINKED', {
      targetUserId: input.userId,
      panitiaSafariDaerahId: existing.panitiaSafariDaerahId,
    }),
  )
  return { userId: input.userId }
}

export async function listTautanAkun(
  repo: UserPanitiaRepository,
  actor: UserPanitiaActor,
): Promise<UserPanitiaRecord[]> {
  await assertCanLink(repo, actor, actor.userId)
  return repo.listLinks()
}
