// modules/kepengurusan/presentation/actions/create-unit.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isOwner } from '@/modules/authorization/domain/permissions'
import { createUnitSchema } from '@/modules/kepengurusan/domain/unit.schema'
import { createUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaUnitRepository()

export async function createUnitAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = createUnitSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await createUnit(repo, parsed.data, { isOwner: isOwner(session.user.role) })
      return { success: true, data: { id: '' } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createUnitAction]', error)
      return { success: false, error: 'Gagal membuat unit', code: 'INTERNAL_ERROR' }
    }
  })
}
