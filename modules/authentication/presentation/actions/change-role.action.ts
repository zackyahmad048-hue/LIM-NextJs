// modules/authentication/presentation/actions/change-role.action.ts
'use server'

import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { z } from 'zod'
import { findUserById, setUserRoleAndType } from '@/modules/authentication/infrastructure/user.repository'
import { createAuditLog } from '@/modules/audit/application/audit-operations'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const schema = z.object({
  userId: z.string().cuid({ message: 'User tidak valid' }),
  role: z.enum([
    'ADMIN_SEKRETARIAT',
    'TIM_WAJIB_KHIDMAH',
    'CONTENT_MANAGER',
    'ADMIN_BIDANG_SAFARI',
    'ADMIN_BIDANG_PESANTREN_RAMADAN',
    'PW',
    'PC',
    'PANITIA_SAFARI_DAERAH',
    'DELEGASI_SAFARI_DAERAH',
    'PENGAJAR_PESANTREN_RAMADAN',
    'GURU_BANTU',
    'LEMBAGA_EKSTERNAL',
    'PONDOK_INTERNAL',
  ]),
})

export async function changeRoleAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'pengguna', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk mengubah role.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined

      const before = await findUserById(parsed.data.userId)
      if (!before) return { success: false, error: 'User tidak ditemukan', code: 'NOT_FOUND' }

      await setUserRoleAndType(before.email, parsed.data.role, before.accountType)

      await createAuditLog({
        userId: session.user.id,
        action: 'PERUBAHAN_ROLE',
        entity: 'User',
        entityId: parsed.data.userId,
        metadata: JSON.stringify({ roleLama: before.role, roleBaru: parsed.data.role }),
        ipAddress,
      })

      return { success: true, data: { id: parsed.data.userId } }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[changeRoleAction]', error)
      return { success: false, error: 'Gagal mengubah role', code: 'INTERNAL_ERROR' }
    }
  })
}
