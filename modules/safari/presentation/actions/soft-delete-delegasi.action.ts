// modules/safari/presentation/actions/soft-delete-delegasi.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { softDeleteDelegasiSafari } from '@/modules/safari/application/delegasi-safari'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaDelegasiRepository()

const schema = z.object({ id: z.string().min(1) })

export async function softDeleteDelegasiAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'delete')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await softDeleteDelegasiSafari(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, parsed.data.id)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[softDeleteDelegasiAction]', error)
      return { success: false, error: 'Gagal menghapus delegasi', code: 'INTERNAL_ERROR' }
    }
  })
}
