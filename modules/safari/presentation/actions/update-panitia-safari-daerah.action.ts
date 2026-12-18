// modules/safari/presentation/actions/update-panitia-safari-daerah.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { z } from 'zod'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { updatePanitiaSafariDaerahSchema } from '@/modules/safari/domain/panitia-safari-daerah.schema'
import { updatePanitiaSafariDaerah } from '@/modules/safari/application/panitia-safari-daerah'
import { PrismaPanitiaSafariDaerahRepository } from '@/modules/safari/infrastructure/prisma-panitia-safari-daerah.repository'
import type { ActionResult } from '@/types/api'
import type { PanitiaSafariDaerahRecord } from '@/modules/safari/domain/panitia-safari-daerah.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaPanitiaSafariDaerahRepository()
const idSchema = z.string().cuid({ message: 'ID panitia tidak valid' })

export async function updatePanitiaSafariDaerahAction(
  formData: FormData,
): Promise<ActionResult<PanitiaSafariDaerahRecord>> {
  const raw = Object.fromEntries(formData)
  const idResult = idSchema.safeParse(raw.id)
  if (!idResult.success) return { success: false, errors: idResult.error.flatten().fieldErrors as unknown as Record<string, string[]> }
  const parsed = updatePanitiaSafariDaerahSchema.safeParse(raw)
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'update')
  if (!decision.allowed) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entityId: idResult.data,
        metadata: { panitiaId: idResult.data, reason: 'izin modul safari:update ditolak' },
      })
    } catch {
      // Audit penolakan bersifat best-effort.
    }
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await updatePanitiaSafariDaerah(repo, {
        userId: session.user.id,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, idResult.data, parsed.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updatePanitiaSafariDaerahAction]', error)
      return { success: false, error: 'Gagal mengubah panitia safari daerah', code: 'INTERNAL_ERROR' }
    }
  })
}
