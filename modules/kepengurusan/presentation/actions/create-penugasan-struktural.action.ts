// modules/kepengurusan/presentation/actions/create-penugasan-struktural.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createPenugasanStrukturalSchema } from '@/modules/kepengurusan/domain/penugasan-struktural.schema'
import { createPenugasanStruktural } from '@/modules/kepengurusan/application/penugasan-struktural'
import { PrismaPenugasanStrukturalRepository } from '@/modules/kepengurusan/infrastructure/prisma-penugasan-struktural.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaPenugasanStrukturalRepository()

export async function createPenugasanStrukturalAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = createPenugasanStrukturalSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await createPenugasanStruktural(repo, parsed.data)
      return { success: true, data: { id: '' } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createPenugasanStrukturalAction]', error)
      return { success: false, error: 'Gagal membuat penugasan', code: 'INTERNAL_ERROR' }
    }
  })
}
