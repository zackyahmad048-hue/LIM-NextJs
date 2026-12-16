// modules/safari/presentation/actions/delete-jurnal.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager, isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { hapusJurnalSchema } from '@/modules/safari/domain/jurnal-safari.schema'
import { hapusJurnal } from '@/modules/safari/application/jurnal-safari'
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaJurnalSafariRepository()

const schema = z.object({ id: z.string().min(1) }).and(hapusJurnalSchema)

export async function deleteJurnalAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'delete')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  if (!isOwnerOrSekretariat(session.user.role)) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entityId: parsed.data.id,
        metadata: { reason: 'hapus jurnal bukan OWNER/ADMIN_SEKRETARIAT' },
      })
    } catch {
      // Audit penolakan bersifat best-effort.
    }
    return { success: false, error: 'Forbidden: Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat menghapus jurnal.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await hapusJurnal(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        canDeleteSent: isOwnerOrSekretariat(session.user.role),
        ipAddress,
      }, parsed.data.id, { alasan: parsed.data.alasan })
      revalidatePath('/dashboard/safari/jurnal', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[deleteJurnalAction]', error)
      return { success: false, error: 'Gagal menghapus jurnal', code: 'INTERNAL_ERROR' }
    }
  })
}
