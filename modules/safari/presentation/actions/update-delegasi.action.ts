// modules/safari/presentation/actions/update-delegasi.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { updateDelegasiSchema } from '@/modules/safari/domain/delegasi-safari.schema'
import { updateDelegasiSafari } from '@/modules/safari/application/delegasi-safari'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import type { ActionResult } from '@/types/api'
import type { DelegasiSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaDelegasiRepository()

const schema = z.object({ id: z.string().min(1) }).and(updateDelegasiSchema)

const HALAMAN_DELEGASI = '/dashboard/safari/delegasi'

/** Query string relatif (hasil `queryStringFilterDelegasi`); dibatasi agar tidak jadi open redirect. */
function sanitasiKembali(value: unknown): string {
  const teks = typeof value === 'string' ? value : ''
  return /^[A-Za-z0-9=&_.%-]*$/.test(teks) ? teks : ''
}

export async function updateDelegasiAction(formData: FormData): Promise<ActionResult<DelegasiSafariRecord>> {
  const raw = Object.fromEntries(formData)
  const kembali = sanitasiKembali(raw.kembali)
  // `kembali` bukan bagian skema update; dibuang agar tidak ikut menjadi data Prisma.
  delete raw.kembali
  const parsed = schema.safeParse({
    ...raw,
    // Checkbox memakai hidden "false" + checkbox "true"; absen = tidak diubah.
    ...(raw.sertifikasiAlQuran === undefined
      ? {}
      : { sertifikasiAlQuran: raw.sertifikasiAlQuran === 'true' || raw.sertifikasiAlQuran === 'on' }),
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  const hasil = await runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const { id, ...fields } = parsed.data
      const result = await updateDelegasiSafari(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        ipAddress,
      }, id, fields)
      revalidatePath(HALAMAN_DELEGASI, 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[updateDelegasiAction]', error)
      return { success: false, error: 'Gagal mengubah delegasi', code: 'INTERNAL_ERROR' }
    }
  })
  // Kembali ke daftar dengan filter + halaman yang sama, bukan tertahan di form ubah.
  // Redirect di luar try/catch agar NEXT_REDIRECT tidak tertelan handler error.
  if (hasil.success) redirect(`${HALAMAN_DELEGASI}${kembali ? `?${kembali}` : ''}`)
  return hasil
}
