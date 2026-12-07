// modules/kepengurusan/presentation/actions/delete-jabatan.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { z } from 'zod'
import { deleteJabatan } from '@/modules/kepengurusan/application/jabatan'
import { PrismaJabatanRepository } from '@/modules/kepengurusan/infrastructure/prisma-jabatan.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const deleteSchema = z.object({ id: z.string().cuid() })
const repo = new PrismaJabatanRepository()

export async function deleteJabatanAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = deleteSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'delete')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await deleteJabatan(repo, parsed.data.id)
      return { success: true, data: { id: parsed.data.id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deleteJabatanAction]', error)
      return { success: false, error: 'Gagal menghapus jabatan', code: 'INTERNAL_ERROR' }
    }
  })
}
