// modules/safari/presentation/actions/create-delegasi.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { createDelegasiSchema, createDelegasiDenganAkunSchema } from '@/modules/safari/domain/delegasi-safari.schema'
import { createDelegasiSafari, buatDelegasiDenganAkun } from '@/modules/safari/application/delegasi-safari'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import type { ActionResult } from '@/types/api'
import type { DelegasiSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'

const repo = new PrismaDelegasiRepository()

export async function createDelegasiAction(formData: FormData): Promise<ActionResult<DelegasiSafariRecord>> {
  const raw = Object.fromEntries(formData)
  const parsed = createDelegasiSchema.safeParse({
    ...raw,
    // Checkbox form mengirim "true"/"on"; tidak dicentang berarti false.
    sertifikasiAlQuran: raw.sertifikasiAlQuran === 'true' || raw.sertifikasiAlQuran === 'on',
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }
  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const result = await createDelegasiSafari(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, parsed.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createDelegasiAction]', error)
      return { success: false, error: 'Gagal membuat delegasi', code: 'INTERNAL_ERROR' }
    }
  })
}

/**
 * ADR-019 satu langkah: buat akun User + DelegasiSafari sekaligus.
 * Role akun dipaksa server (DELEGASI_SAFARI_DAERAH); kata sandi sementara
 * dikembalikan sekali di data dan tidak pernah disimpan/log.
 */
export async function createDelegasiDenganAkunAction(
  formData: FormData,
): Promise<ActionResult<{ delegasiId: string; email: string; temporaryPassword: string }>> {
  const raw = Object.fromEntries(formData)
  const parsed = createDelegasiDenganAkunSchema.safeParse({
    ...raw,
    sertifikasiAlQuran: raw.sertifikasiAlQuran === 'true' || raw.sertifikasiAlQuran === 'on',
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }
  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const hasil = await buatDelegasiDenganAkun(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, parsed.data)
      revalidatePath('/dashboard/safari/delegasi', 'page')
      return {
        success: true,
        data: { delegasiId: hasil.delegasi.id, email: hasil.user.email, temporaryPassword: hasil.temporaryPassword },
      }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[createDelegasiDenganAkunAction]', error)
      return { success: false, error: 'Gagal membuat akun delegasi', code: 'INTERNAL_ERROR' }
    }
  })
}
