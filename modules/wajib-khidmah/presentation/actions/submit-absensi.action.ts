// modules/wajib-khidmah/presentation/actions/submit-absensi.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { createAbsensiSchema } from '@/modules/wajib-khidmah/domain/absensi.types'
import { submitAbsensiRecord } from '@/modules/wajib-khidmah/application/wajib-khidmah-operations'
import type { ActionResult } from '@/types/api'
import type { AbsensiHarian } from '@/generated/client'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

export async function submitAbsensiAction(
  formData: FormData
): Promise<ActionResult<AbsensiHarian>> {
  const rawData = Object.fromEntries(formData)
  const parsedRaw = {
    ...rawData,
    jumlahJamaah: rawData.jumlahJamaah ? Number(rawData.jumlahJamaah) : undefined,
  }

  const parsedForm = createAbsensiSchema.safeParse(parsedRaw)
  if (!parsedForm.success) {
    return { success: false, errors: parsedForm.error.flatten().fieldErrors }
  }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized: Silakan login terlebih dahulu' }

  const decision = await authorizePage(session, 'wajib-khidmah', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul wajib-kidmah.', code: 'FORBIDDEN' }
  }
  return runWithSessionTenant(session, async () => {
    const headersList = await (await import('next/headers')).headers()
    const ipAddress = headersList.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1'

    try {
      const result = await submitAbsensiRecord({
        ...parsedForm.data,
        tanggal: new Date(parsedForm.data.tanggal),
      }, {
        userId: session.user.id,
        role: session.user.role,
        accountType: session.user.accountType,
        ipAddress,
      })
      ;(await import('next/cache')).revalidatePath('/dashboard/wajib-khidmah/laporan', 'page')
      return { success: true, data: result }
    } catch (error) {
      console.error('[submitAbsensiAction] Error:', error)
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      return { success: false, error: 'Gagal mengirim absensi' }
    }
  })
}
