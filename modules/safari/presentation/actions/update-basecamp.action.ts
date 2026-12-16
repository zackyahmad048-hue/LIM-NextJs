// modules/safari/presentation/actions/update-basecamp.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { updateBasecampSchema } from '@/modules/safari/domain/basecamp.schema'
import { updateBasecampBerpanitia } from '@/modules/safari/application/basecamp'
import { PrismaBasecampRepository } from '@/modules/safari/infrastructure/prisma-basecamp.repository'
import type { ActionResult } from '@/types/api'
import type { BasecampRecord } from '@/modules/safari/domain/basecamp.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaBasecampRepository()

const schema = z.object({ id: z.string().min(1) }).and(updateBasecampSchema)

export async function updateBasecampAction(formData: FormData): Promise<ActionResult<BasecampRecord>> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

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
      const { id, ...fields } = parsed.data
      const result = await updateBasecampBerpanitia(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, id, fields)
      revalidatePath('/dashboard/safari/basecamp', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updateBasecampAction]', error)
      return { success: false, error: 'Gagal mengubah basecamp', code: 'INTERNAL_ERROR' }
    }
  })
}
