// modules/kepengurusan/presentation/actions/create-periode.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createPeriodeSchema } from '@/modules/kepengurusan/domain/periode.schema'
import { createPeriode } from '@/modules/kepengurusan/application/periode'
import { PrismaPeriodeRepository } from '@/modules/kepengurusan/infrastructure/prisma-periode.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaPeriodeRepository()

export async function createPeriodeAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = createPeriodeSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const created = await createPeriode(repo, parsed.data)
      return { success: true, data: { id: created.id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createPeriodeAction]', error)
      return { success: false, error: 'Gagal membuat periode', code: 'INTERNAL_ERROR' }
    }
  })
}
