// modules/safari/presentation/actions/save-laporan-safari.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager, isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { isJenisLaporanSafari, simpanDraftSchemas } from '@/modules/safari/domain/laporan-safari.schema'
import { simpanDraft, type LaporanSafariActor } from '@/modules/safari/application/laporan-safari'
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import type { ActionResult } from '@/types/api'
import type { LaporanSafariRow } from '@/modules/safari/domain/laporan-safari.types'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaLaporanSafariRepository()

const jenisSchema = z.object({ jenis: z.string() })

export async function buildLaporanActor(session: LIMSession): Promise<LaporanSafariActor> {
  const h = await headers()
  return {
    userId: session.user.id,
    isPanitiaManager: isPanitiaManager(session.user.role),
    canDeleteSent: isOwnerOrSekretariat(session.user.role),
    ipAddress: h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined,
  }
}

export async function saveLaporanSafariAction(
  formData: FormData,
): Promise<ActionResult<LaporanSafariRow>> {
  const raw = Object.fromEntries(formData)
  const jenisParsed = jenisSchema.safeParse(raw)
  if (!jenisParsed.success || !isJenisLaporanSafari(jenisParsed.data.jenis)) {
    return { success: false, error: 'Jenis laporan tidak valid', code: 'VALIDATION_ERROR' }
  }
  const jenis = jenisParsed.data.jenis
  const parsed = simpanDraftSchemas[jenis].safeParse(raw)
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entity: `LaporanSafari${jenis}`,
        entityId: (parsed.data as { panitiaSafariDaerahId?: string }).panitiaSafariDaerahId ?? session.user.id,
        metadata: { reason: 'izin modul safari:create ditolak' },
      })
    } catch {
      // Audit penolakan bersifat best-effort.
    }
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const data = parsed.data as {
        panitiaSafariDaerahId?: string
        periode: string
        [key: string]: string | number | undefined
      }
      const { panitiaSafariDaerahId, periode, ...fields } = data
      const result = await simpanDraft(repo, await buildLaporanActor(session), jenis, {
        panitiaSafariDaerahId,
        periode,
        fields,
      })
      revalidatePath('/dashboard/safari/laporan', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[saveLaporanSafariAction]', error)
      return { success: false, error: 'Gagal menyimpan laporan', code: 'INTERNAL_ERROR' }
    }
  })
}
