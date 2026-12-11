// modules/safari/presentation/actions/create-titik-dakwah.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createTitikDakwahSchema } from '@/modules/safari/domain/titik-dakwah.schema'
import { createTitikDakwahRecord } from '@/modules/safari/application/safari-operations'
import type { ActionResult } from '@/types/api'
import type { TitikDakwahRecord } from '@/modules/safari/domain/titik-dakwah.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

export async function createTitikDakwahAction(formData: FormData): Promise<ActionResult<TitikDakwahRecord>> {
  const parsed = createTitikDakwahSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }
  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await createTitikDakwahRecord(parsed.data, {
        userId: session.user.id,
        role: session.user.role,
        accountType: session.user.accountType,
        ipAddress,
      })
      revalidatePath('/dashboard/safari/titik-dakwah', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createTitikDakwahAction]', error)
      return { success: false, error: 'Gagal membuat titik dakwah', code: 'INTERNAL_ERROR' }
    }
  })
}