// modules/kepengurusan/presentation/actions/update-unit.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { resolveTenantScope } from '@/lib/auth-subject'
import { z } from 'zod'
import { updateUnitSchema } from '@/modules/kepengurusan/domain/unit.schema'
import { updateUnit, getUnitById } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const idSchema = z.string().cuid({ message: 'ID unit tidak valid' })
const repo = new PrismaUnitRepository()

export async function updateUnitAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const raw = Object.fromEntries(formData)
  const idResult = idSchema.safeParse(raw.id)
  const inputResult = updateUnitSchema.safeParse(raw)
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
      await getUnitById(repo, id)
      await updateUnit(repo, id, input, { isPusat: resolveTenantScope(session.user.role) === 'PUSAT' })
      return { success: true, data: { id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updateUnitAction]', error)
      return { success: false, error: 'Gagal mengubah unit', code: 'INTERNAL_ERROR' }
    }
  })
}
