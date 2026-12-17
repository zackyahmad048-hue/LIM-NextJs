// modules/authentication/presentation/actions/ganti-sandi.action.ts
'use server'

import { headers } from 'next/headers'
import { getSession } from '@/lib/auth'
import { gantiSandiSchema } from '@/modules/authentication/domain/user.schema'
import { ubahSandiSendiri } from '@/modules/authentication/application/change-password'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'

export async function gantiSandiAction(formData: FormData): Promise<ActionResult<null>> {
  const parsed = gantiSandiSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  try {
    await ubahSandiSendiri({
      userId: session.user.id,
      currentPassword: parsed.data.sandiLama,
      newPassword: parsed.data.sandiBaru,
      headers: await headers(),
    })
    return { success: true, data: null }
  } catch (error) {
    console.error('[gantiSandiAction]', error)
    return { success: false, error: 'Sandi lama tidak cocok atau gagal mengganti sandi', code: 'VALIDATION_ERROR' }
  }
}
