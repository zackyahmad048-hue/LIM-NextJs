// modules/safari/presentation/actions/link-user-panitia.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { tautkanAkunSchema } from '@/modules/safari/domain/user-panitia.schema'
import { tautkanAkunKePanitia } from '@/modules/safari/application/user-panitia'
import { PrismaUserPanitiaRepository } from '@/modules/safari/infrastructure/prisma-user-panitia.repository'
import type { ActionResult } from '@/types/api'
import type { UserPanitiaRecord } from '@/modules/safari/domain/user-panitia.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaUserPanitiaRepository()

export async function linkUserPanitiaAction(formData: FormData): Promise<ActionResult<UserPanitiaRecord>> {
  const parsed = tautkanAkunSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  if (!isOwnerOrSekretariat(session.user.role)) {
    try {
      await repo.recordAudit({
        userId: session.user.id,
        action: 'ACCESS_DENIED',
        entityId: parsed.data.userId,
        metadata: { reason: 'tautkan akun bukan OWNER/ADMIN_SEKRETARIAT' },
      })
    } catch {
      // Audit penolakan bersifat best-effort.
    }
    return { success: false, error: 'Forbidden: Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat mengelola tautan akun panitia.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await tautkanAkunKePanitia(repo, {
        userId: session.user.id,
        canLink: isOwnerOrSekretariat(session.user.role),
        ipAddress,
      }, parsed.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[linkUserPanitiaAction]', error)
      return { success: false, error: 'Gagal menautkan akun ke panitia', code: 'INTERNAL_ERROR' }
    }
  })
}
