// modules/safari/presentation/actions/deactivate-panitia-safari-daerah.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { z } from 'zod'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { deactivatePanitiaSafariDaerah } from '@/modules/safari/application/panitia-safari-daerah'
import { PrismaPanitiaSafariDaerahRepository } from '@/modules/safari/infrastructure/prisma-panitia-safari-daerah.repository'
import type { ActionResult } from '@/types/api'
import type { PanitiaSafariDaerahRecord } from '@/modules/safari/domain/panitia-safari-daerah.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaPanitiaSafariDaerahRepository()
const idSchema = z.string().cuid({ message: 'ID panitia tidak valid' })

// Non-aktifkan = soft-delete (deletedAt), izinnya 'update' seperti pulihkan;
// pengecekan pengurus unit dilakukan use case dari akun organisasi pengguna.
export async function deactivatePanitiaSafariDaerahAction(
  formData: FormData,
): Promise<ActionResult<PanitiaSafariDaerahRecord>> {
  const idResult = idSchema.safeParse(Object.fromEntries(formData).id)
  if (!idResult.success) return { success: false, errors: idResult.error.flatten().fieldErrors as unknown as Record<string, string[]> }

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
      const result = await deactivatePanitiaSafariDaerah(repo, {
        userId: session.user.id,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, idResult.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deactivatePanitiaSafariDaerahAction]', error)
      return { success: false, error: 'Gagal menonaktifkan panitia safari daerah', code: 'INTERNAL_ERROR' }
    }
  })
}
