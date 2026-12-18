// modules/safari/presentation/actions/create-panitia-safari-daerah.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { createPanitiaSafariDaerahSchema } from '@/modules/safari/domain/panitia-safari-daerah.schema'
import { createPanitiaSafariDaerah } from '@/modules/safari/application/panitia-safari-daerah'
import { PrismaPanitiaSafariDaerahRepository } from '@/modules/safari/infrastructure/prisma-panitia-safari-daerah.repository'
import type { ActionResult } from '@/types/api'
import type { PanitiaSafariDaerahRecord } from '@/modules/safari/domain/panitia-safari-daerah.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaPanitiaSafariDaerahRepository()

export async function createPanitiaSafariDaerahAction(
  formData: FormData,
): Promise<ActionResult<PanitiaSafariDaerahRecord>> {
  const parsed = createPanitiaSafariDaerahSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entityId: parsed.data.unitId,
        metadata: { unitId: parsed.data.unitId, reason: 'izin modul safari:create ditolak' },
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
      const result = await createPanitiaSafariDaerah(repo, {
        userId: session.user.id,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, parsed.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createPanitiaSafariDaerahAction]', error)
      return { success: false, error: 'Gagal membuat panitia safari daerah', code: 'INTERNAL_ERROR' }
    }
  })
}
