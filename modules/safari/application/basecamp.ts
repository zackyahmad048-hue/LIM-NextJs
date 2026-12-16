// modules/safari/application/basecamp.ts
// ADR-019 PR-6c-2: Basecamp wajib berpanitia (item panitia). Legacy (panitia NULL)
// hanya baca untuk non-pengelola; penolakan untuk legacy dicatat ACCESS_DENIED.

import { ApiError } from '@/lib/api/errors'
import type {
  BasecampAuditDraft,
  BasecampRecord,
  BasecampRepository,
} from '@/modules/safari/domain/basecamp.repository'
import type {
  CreateBasecampInput,
  UpdateBasecampInput,
} from '@/modules/safari/domain/basecamp.schema'

export type BasecampActor = {
  userId: string
  role: string
  isPanitiaManager: boolean
  ipAddress?: string
}

const ENTITY = 'Basecamp'

function auditFor(actor: BasecampActor, action: string, metadata: Record<string, unknown>): BasecampAuditDraft {
  return { userId: actor.userId, action, metadata, ipAddress: actor.ipAddress }
}

async function recordDenied(
  repo: BasecampRepository,
  actor: BasecampActor,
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
  repo: BasecampRepository,
  actor: BasecampActor,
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

async function assertCanManageBasecamp(
  repo: BasecampRepository,
  actor: BasecampActor,
  row: BasecampRecord,
) {
  if (actor.isPanitiaManager) return
  if (!row.panitiaSafariDaerahId) {
    await recordDenied(repo, actor, row.id, { entity: ENTITY, reason: 'basecamp legacy hanya pengelola' })
    throw new ApiError('FORBIDDEN', 'Basecamp tanpa panitia hanya dapat diubah pengelola', 403)
  }
  const mappedPanitiaId = await repo.findPanitiaIdByUserId(actor.userId)
  if (mappedPanitiaId !== row.panitiaSafariDaerahId) {
    await recordDenied(repo, actor, row.id, {
      entity: ENTITY,
      panitiaSafariDaerahId: row.panitiaSafariDaerahId,
      reason: 'bukan panitia pemilik basecamp',
    })
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengelola basecamp panitia Anda', 403)
  }
}

export async function createBasecampBerpanitia(
  repo: BasecampRepository,
  actor: BasecampActor,
  input: CreateBasecampInput,
): Promise<BasecampRecord> {
  const panitia = await resolvePanitia(repo, actor, input.panitiaSafariDaerahId)
  const { panitiaSafariDaerahId: _client, ...rest } = input
  void _client
  return repo.createBerpanitia(
    {
      ...rest,
      panitiaSafariDaerahId: panitia.id,
      unitId: panitia.unitId,
      createdById: actor.userId,
    },
    auditFor(actor, 'BASECAMP_CREATED', { panitiaSafariDaerahId: panitia.id }),
  )
}

export async function updateBasecampBerpanitia(
  repo: BasecampRepository,
  actor: BasecampActor,
  id: string,
  input: UpdateBasecampInput,
): Promise<BasecampRecord> {
  const row = await repo.findById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
  }
  await assertCanManageBasecamp(repo, actor, row)

  const { panitiaSafariDaerahId, ...rest } = input
  let unitId: string | undefined
  if (panitiaSafariDaerahId && panitiaSafariDaerahId !== row.panitiaSafariDaerahId) {
    if (!actor.isPanitiaManager) {
      await recordDenied(repo, actor, id, { entity: ENTITY, reason: 'pindah panitia hanya pengelola' })
      throw new ApiError('FORBIDDEN', 'Hanya pengelola yang dapat memindahkan basecamp ke panitia lain', 403)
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

  return repo.updateBerpanitia(
    id,
    {
      ...rest,
      ...(panitiaSafariDaerahId ? { panitiaSafariDaerahId } : {}),
      ...(unitId ? { unitId } : {}),
    },
    auditFor(actor, 'BASECAMP_UPDATED', { panitiaSafariDaerahId: row.panitiaSafariDaerahId }),
  )
}

export async function softDeleteBasecamp(
  repo: BasecampRepository,
  actor: BasecampActor,
  id: string,
): Promise<{ id: string }> {
  const row = await repo.findById(id)
  if (!row || row.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
  }
  await assertCanManageBasecamp(repo, actor, row)
  await repo.softDeleteBerpanitia(
    id,
    auditFor(actor, 'BASECAMP_DELETED', { panitiaSafariDaerahId: row.panitiaSafariDaerahId }),
  )
  return { id }
}
