// modules/safari/presentation/actions/delete-laporan-safari-sent.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { hapusTerkirimSchema, isJenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.schema'
import { hapusTerkirim } from '@/modules/safari/application/laporan-safari'
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import { buildLaporanActor } from './save-laporan-safari.action'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaLaporanSafariRepository()

const schema = z.object({ jenis: z.string(), id: z.string().min(1) }).and(hapusTerkirimSchema)

export async function deleteLaporanSafariSentAction(
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }
  if (!isJenisLaporanSafari(parsed.data.jenis)) {
    return { success: false, error: 'Jenis laporan tidak valid', code: 'VALIDATION_ERROR' }
  }
  const jenis = parsed.data.jenis

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'delete')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  // Re-check di action (selain di use case): hanya OWNER/ADMIN_SEKRETARIAT.
  if (!isOwnerOrSekretariat(session.user.role)) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entity: `LaporanSafari${jenis}`,
        entityId: parsed.data.id,
        metadata: { reason: 'hapus terkirim bukan OWNER/ADMIN_SEKRETARIAT' },
      })
    } catch {
      // Audit penolakan bersifat best-effort.
    }
    return { success: false, error: 'Forbidden: Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat menghapus laporan terkirim.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const result = await hapusTerkirim(
        repo,
        await buildLaporanActor(session),
        jenis,
        parsed.data.id,
        parsed.data.alasan,
      )
      revalidatePath('/dashboard/safari/laporan', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deleteLaporanSafariSentAction]', error)
      return { success: false, error: 'Gagal menghapus laporan terkirim', code: 'INTERNAL_ERROR' }
    }
  })
}
