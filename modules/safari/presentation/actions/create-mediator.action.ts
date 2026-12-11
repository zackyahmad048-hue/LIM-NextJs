// modules/safari/presentation/actions/create-mediator.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createMediatorSchema } from '@/modules/safari/domain/mediator.schema'
import { createMediatorRecord } from '@/modules/safari/application/safari-operations'
import type { ActionResult } from '@/types/api'
import type { MediatorRecord } from '@/modules/safari/domain/mediator.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

export async function createMediatorAction(formData: FormData): Promise<ActionResult<MediatorRecord>> {
  const parsed = createMediatorSchema.safeParse(Object.fromEntries(formData))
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
      const result = await createMediatorRecord(parsed.data, {
        userId: session.user.id,
        role: session.user.role,
        accountType: session.user.accountType,
        ipAddress,
      })
      revalidatePath('/dashboard/safari/mediator', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createMediatorAction]', error)
      return { success: false, error: 'Gagal membuat mediator', code: 'INTERNAL_ERROR' }
    }
  })
}