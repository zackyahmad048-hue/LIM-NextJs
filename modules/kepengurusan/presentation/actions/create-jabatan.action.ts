// modules/kepengurusan/presentation/actions/create-jabatan.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createJabatanSchema } from '@/modules/kepengurusan/domain/jabatan.schema'
import { createJabatan } from '@/modules/kepengurusan/application/jabatan'
import { PrismaJabatanRepository } from '@/modules/kepengurusan/infrastructure/prisma-jabatan.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaJabatanRepository()

export async function createJabatanAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = createJabatanSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'kepengurusan', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul kepengurusan.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      await createJabatan(repo, parsed.data)
      return { success: true, data: { id: '' } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createJabatanAction]', error)
      return { success: false, error: 'Gagal membuat jabatan', code: 'INTERNAL_ERROR' }
    }
  })
}
