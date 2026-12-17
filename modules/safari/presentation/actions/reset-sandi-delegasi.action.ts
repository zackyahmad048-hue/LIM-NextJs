// modules/safari/presentation/actions/reset-sandi-delegasi.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { resetSandiDelegasi } from '@/modules/safari/application/delegasi-safari'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaDelegasiRepository()

/** ADR-019: reset sandi delegasi; sandi baru hanya ada di data hasil (tampil sekali). */
export async function resetSandiDelegasiAction(
  formData: FormData,
): Promise<ActionResult<{ delegasiId: string; email: string; temporaryPassword: string }>> {
  const delegasiId = String(formData.get('id') ?? '').trim()
  if (!delegasiId) return { success: false, error: 'Delegasi tidak valid', code: 'VALIDATION_ERROR' }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const hasil = await resetSandiDelegasi(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, delegasiId)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return {
        success: true,
        data: { delegasiId, email: hasil.email, temporaryPassword: hasil.temporaryPassword },
      }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[resetSandiDelegasiAction]', error)
      return { success: false, error: 'Gagal mereset sandi delegasi', code: 'INTERNAL_ERROR' }
    }
  })
}
