// modules/kepengurusan/presentation/actions/update-jabatan.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { z } from 'zod'
import { updateJabatanSchema } from '@/modules/kepengurusan/domain/jabatan.schema'
import { updateJabatan, getJabatanById } from '@/modules/kepengurusan/application/jabatan'
import { PrismaJabatanRepository } from '@/modules/kepengurusan/infrastructure/prisma-jabatan.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const idSchema = z.string().cuid({ message: 'ID jabatan tidak valid' })
const repo = new PrismaJabatanRepository()

export async function updateJabatanAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const raw = Object.fromEntries(formData)
  const idResult = idSchema.safeParse(raw.id)
  const inputResult = updateJabatanSchema.safeParse(raw)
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
      await getJabatanById(repo, id)
      await updateJabatan(repo, id, input)
      return { success: true, data: { id } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updateJabatanAction]', error)
      return { success: false, error: 'Gagal mengubah jabatan', code: 'INTERNAL_ERROR' }
    }
  })
}
