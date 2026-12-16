// modules/safari/presentation/actions/delete-laporan-safari-draft.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isJenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.schema'
import { hapusDraft } from '@/modules/safari/application/laporan-safari'
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import { buildLaporanActor } from './save-laporan-safari.action'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaLaporanSafariRepository()

const schema = z.object({ jenis: z.string(), id: z.string().min(1) })

export async function deleteLaporanSafariDraftAction(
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

  return runWithSessionTenant(session, async () => {
    try {
      const result = await hapusDraft(
        repo,
        await buildLaporanActor(session),
        jenis,
        parsed.data.id,
      )
      revalidatePath('/dashboard/safari/laporan', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deleteLaporanSafariDraftAction]', error)
      return { success: false, error: 'Gagal menghapus draft laporan', code: 'INTERNAL_ERROR' }
    }
  })
}
