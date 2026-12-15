// modules/kepengurusan/presentation/actions/delete-unit.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isOwner } from '@/modules/authorization/domain/permissions'
import { z } from 'zod'
import { deleteUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const deleteSchema = z.object({ id: z.string().cuid() })
const repo = new PrismaUnitRepository()

export async function deleteUnitAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = deleteSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'delete')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }
  if (!isOwner(session.user.role)) {
    return { success: false, error: 'Forbidden: hanya OWNER yang boleh menghapus unit.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await deleteUnit(repo, parsed.data.id, { isOwner: true })
      return { success: true, data: { id: parsed.data.id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deleteUnitAction]', error)
      return { success: false, error: 'Gagal menghapus unit', code: 'INTERNAL_ERROR' }
    }
  })
}
