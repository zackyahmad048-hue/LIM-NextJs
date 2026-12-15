// modules/safari/application/panitia-safari-daerah.ts
// ADR-018 PR-3: use case Panitia Safari Daerah.
// "Menaungi" ditentukan dari unit akun organisasi pengguna (resolve di
// repository; keputusan Owner 2026-12-15: bukan PenugasanStruktural). Pengelola panitia
// eksplisit (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) selalu boleh.
import type {
  PanitiaSafariDaerahRecord,
  PanitiaSafariDaerahRepository,
} from '@/modules/safari/domain/panitia-safari-daerah.repository'
import type {
  CreatePanitiaSafariDaerahInput,
  UpdatePanitiaSafariDaerahInput,
} from '@/modules/safari/domain/panitia-safari-daerah.schema'
import { ApiError } from '@/lib/api/errors'

export type PanitiaActor = {
  userId: string
  // Pengelola panitia eksplisit: OWNER / ADMIN_SEKRETARIAT / ADMIN_BIDANG_SAFARI
  // (modules/authorization/domain/permissions isPanitiaManager), bukan scope PUSAT umum.
  isPanitiaManager: boolean
  ipAddress?: string
}

async function recordDenied(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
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
    // Audit penolakan bersifat best-effort; jangan tutupi error FORBIDDEN.
  }
}

async function assertCanManageUnit(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
  unitId: string,
) {
  if (actor.isPanitiaManager) return
  const activeUnitIds = await repo.findUnitIdsByUserId(actor.userId)
  if (!activeUnitIds.includes(unitId)) {
    await recordDenied(repo, actor, unitId, { unitId, reason: 'bukan pengurus unit' })
    throw new ApiError('FORBIDDEN', 'Anda bukan pengurus unit yang menaungi panitia ini', 403)
  }
}

async function assertKodeIndeksUnique(
  repo: PanitiaSafariDaerahRepository,
  kodeIndeks: string,
  excludeId?: string,
) {
  const existing = await repo.findByKodeIndeks(kodeIndeks)
  if (existing && existing.id !== excludeId) {
    throw new ApiError('CONFLICT', 'Kode indeks sudah dipakai panitia lain', 409)
  }
}

export async function createPanitiaSafariDaerah(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
  input: CreatePanitiaSafariDaerahInput,
): Promise<PanitiaSafariDaerahRecord> {
  await assertCanManageUnit(repo, actor, input.unitId)

  const unit = await repo.findUnitById(input.unitId)
  if (!unit) throw new ApiError('NOT_FOUND', 'Unit induk tidak ditemukan', 404)
  if (!unit.tingkat) {
    throw new ApiError('VALIDATION_ERROR', 'Tingkat unit induk belum terisi', 422)
  }

  const existingByUnit = await repo.findByUnitId(input.unitId)
  if (existingByUnit && !existingByUnit.deletedAt) {
    throw new ApiError('CONFLICT', 'Unit tersebut sudah memiliki Panitia Safari Daerah', 409)
  }

  await assertKodeIndeksUnique(repo, input.kodeIndeks, existingByUnit?.id)

  if (existingByUnit?.deletedAt) {
    // Kode indeks tidak boleh diubah saat pemulihan oleh non-pengelola.
    if (input.kodeIndeks !== existingByUnit.kodeIndeks && !actor.isPanitiaManager) {
      await recordDenied(repo, actor, existingByUnit.id, {
        panitiaId: existingByUnit.id,
        reason: 'ubah kode indeks oleh non-pengelola saat pemulihan',
      })
      throw new ApiError('FORBIDDEN', 'Kode indeks hanya boleh diubah oleh pengelola panitia', 403)
    }
    const restored = await repo.restore(existingByUnit.id, {
      userId: actor.userId,
      action: 'PANITIA_SAFARI_DAERAH_RESTORED',
      metadata: { kodeIndeks: existingByUnit.kodeIndeks, unitId: input.unitId },
      ipAddress: actor.ipAddress,
    })
    if (restored.nama !== input.nama || restored.kodeIndeks !== input.kodeIndeks) {
      return repo.update(
        restored.id,
        { nama: input.nama, kodeIndeks: input.kodeIndeks },
        {
          userId: actor.userId,
          action: 'PANITIA_SAFARI_DAERAH_UPDATED',
          metadata: { kodeIndeks: input.kodeIndeks, unitId: input.unitId, via: 'create-restore' },
          ipAddress: actor.ipAddress,
        },
      )
    }
    return restored
  }

  return repo.create(
    { nama: input.nama, kodeIndeks: input.kodeIndeks, unitId: input.unitId, tingkat: unit.tingkat },
    {
      userId: actor.userId,
      action: 'PANITIA_SAFARI_DAERAH_CREATED',
      metadata: { kodeIndeks: input.kodeIndeks, unitId: input.unitId },
      ipAddress: actor.ipAddress,
    },
  )
}

export async function updatePanitiaSafariDaerah(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
  id: string,
  input: UpdatePanitiaSafariDaerahInput,
): Promise<PanitiaSafariDaerahRecord> {
  const existing = await repo.findById(id)
  if (!existing) throw new ApiError('NOT_FOUND', 'Panitia Safari Daerah tidak ditemukan', 404)
  if (existing.deletedAt) {
    throw new ApiError('CONFLICT', 'Panitia sudah dihapus; pulihkan terlebih dahulu', 409)
  }
  if (!existing.unitId) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
  }

  await assertCanManageUnit(repo, actor, existing.unitId)

  const data: { nama?: string; kodeIndeks?: string } = {}
  if (input.nama !== undefined) data.nama = input.nama
  if (input.kodeIndeks !== undefined && input.kodeIndeks !== existing.kodeIndeks) {
    if (!actor.isPanitiaManager) {
      await recordDenied(repo, actor, existing.id, { panitiaId: existing.id, reason: 'ubah kode indeks oleh non-pengelola' })
      throw new ApiError('FORBIDDEN', 'Kode indeks hanya boleh diubah oleh pengelola panitia', 403)
    }
    await assertKodeIndeksUnique(repo, input.kodeIndeks, existing.id)
    data.kodeIndeks = input.kodeIndeks
  }

  if (Object.keys(data).length === 0) return existing

  return repo.update(id, data, {
    userId: actor.userId,
    action: 'PANITIA_SAFARI_DAERAH_UPDATED',
    metadata: { kodeIndeks: data.kodeIndeks ?? existing.kodeIndeks, unitId: existing.unitId },
    ipAddress: actor.ipAddress,
  })
}

// Non-aktifkan = soft-delete (deletedAt terisi), bukan hapus permanen;
// baris tetap ada dan bisa dipulihkan.
export async function deactivatePanitiaSafariDaerah(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
  id: string,
): Promise<PanitiaSafariDaerahRecord> {
  const existing = await repo.findById(id)
  if (!existing) throw new ApiError('NOT_FOUND', 'Panitia Safari Daerah tidak ditemukan', 404)
  if (existing.deletedAt) {
    throw new ApiError('CONFLICT', 'Panitia sudah nonaktif', 409)
  }
  if (!existing.unitId) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
  }

  await assertCanManageUnit(repo, actor, existing.unitId)

  return repo.deactivate(id, {
    userId: actor.userId,
    action: 'PANITIA_SAFARI_DAERAH_DEACTIVATED',
    metadata: { kodeIndeks: existing.kodeIndeks, unitId: existing.unitId },
    ipAddress: actor.ipAddress,
  })
}

export async function restorePanitiaSafariDaerah(
  repo: PanitiaSafariDaerahRepository,
  actor: PanitiaActor,
  id: string,
): Promise<PanitiaSafariDaerahRecord> {
  const existing = await repo.findById(id)
  if (!existing) throw new ApiError('NOT_FOUND', 'Panitia Safari Daerah tidak ditemukan', 404)
  if (!existing.deletedAt) {
    throw new ApiError('CONFLICT', 'Panitia masih aktif', 409)
  }
  if (!existing.unitId) {
    throw new ApiError('VALIDATION_ERROR', 'Panitia belum memiliki unit induk', 422)
  }

  await assertCanManageUnit(repo, actor, existing.unitId)

  return repo.restore(id, {
    userId: actor.userId,
    action: 'PANITIA_SAFARI_DAERAH_RESTORED',
    metadata: { kodeIndeks: existing.kodeIndeks, unitId: existing.unitId },
    ipAddress: actor.ipAddress,
  })
}
