// modules/kepengurusan/presentation/actions/update-periode.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { z } from 'zod'
import { updatePeriodeSchema } from '@/modules/kepengurusan/domain/periode.schema'
import { updatePeriode, getPeriodeById } from '@/modules/kepengurusan/application/periode'
import { PrismaPeriodeRepository } from '@/modules/kepengurusan/infrastructure/prisma-periode.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const idSchema = z.string().cuid({ message: 'ID periode tidak valid' })
const repo = new PrismaPeriodeRepository()

export async function updatePeriodeAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const raw = Object.fromEntries(formData)
  const idResult = idSchema.safeParse(raw.id)
  const inputResult = updatePeriodeSchema.safeParse(raw)
  if (!idResult.success) return { success: false, errors: idResult.error.flatten().fieldErrors as unknown as Record<string, string[]> }
  if (!inputResult.success) return { success: false, errors: inputResult.error.flatten().fieldErrors as unknown as Record<string, string[]> }
  const id = idResult.data
  const input = inputResult.data

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await getPeriodeById(repo, id)
      await updatePeriode(repo, id, input)
      return { success: true, data: { id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updatePeriodeAction]', error)
      return { success: false, error: 'Gagal mengubah periode', code: 'INTERNAL_ERROR' }
    }
  })
}
