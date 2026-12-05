'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { ApiError } from '@/lib/api/errors'
import { enforceRateLimit } from '@/lib/api/rate-limit'
import { getObjectSize, getR2Config } from '@/lib/storage/r2'
import {
  UPLOAD_RULES,
  permohonanFormDataToObject,
  submitPermohonanGuruBantuSchema,
} from '@/modules/wajib-khidmah/domain/permohonan-guru-bantu.schema'
import { createPermohonanGuruBantuRecord } from '@/modules/wajib-khidmah/application/wajib-khidmah-operations'
import type { ActionResult } from '@/types/api'

export type SubmitPermohonanResult = { id: string; createdAt: Date }

// Publik (tanpa login) → PermohonanGuruBantu berstatus DIAJUKAN, ditinjau tim pusat di dashboard.
export async function submitPermohonanGuruBantuAction(
  formData: FormData
): Promise<ActionResult<SubmitPermohonanResult>> {
  // Honeypot: manusia tidak melihat field ini; bot yang mengisinya diberi respons seolah berhasil.
  if (typeof formData.get('website') === 'string' && formData.get('website') !== '') {
    return { success: true, data: { id: 'diterima', createdAt: new Date() } }
  }

  const parsed = submitPermohonanGuruBantuSchema.safeParse(permohonanFormDataToObject(formData))
  if (!parsed.success) {
    return {
      success: false,
      error: 'Periksa kembali isian yang ditandai.',
      errors: parsed.error.flatten().fieldErrors,
      code: 'VALIDATION_ERROR',
    }
  }

  try {
    const h = await headers()
    const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    await enforceRateLimit({ key: ip, prefix: 'permohonan-gb:submit', tokens: 3, window: '1 h' })

    const cfg = getR2Config()
    if (!cfg) throw new ApiError('INTERNAL_ERROR', 'Penyimpanan berkas belum dikonfigurasi', 503)

    // Pastikan berkas benar-benar sudah terunggah dan ukurannya sesuai batas.
    const files = [
      { field: 'fotoPengasuhUrl', key: parsed.data.fotoPengasuhUrl, max: UPLOAD_RULES.foto.maxBytes },
      { field: 'fotoPJUrl', key: parsed.data.fotoPJUrl, max: UPLOAD_RULES.foto.maxBytes },
      { field: 'filePdfUrl', key: parsed.data.filePdfUrl, max: UPLOAD_RULES.dokumen.maxBytes },
    ]
    const sizes = await Promise.all(files.map((f) => getObjectSize(cfg, f.key)))
    const fileErrors: Record<string, string[]> = {}
    files.forEach((f, i) => {
      const size = sizes[i]
      if (size === null || size === undefined) fileErrors[f.field] = ['Berkas belum terunggah, pilih ulang berkasnya']
      else if (size > f.max) fileErrors[f.field] = ['Ukuran berkas melebihi batas']
    })
    if (Object.keys(fileErrors).length > 0) {
      return { success: false, error: 'Ada berkas yang perlu diunggah ulang.', errors: fileErrors, code: 'VALIDATION_ERROR' }
    }

    const record = await createPermohonanGuruBantuRecord(parsed.data)
    revalidatePath('/dashboard/wajib-khidmah/permohonan', 'page')
    return { success: true, data: record }
  } catch (error) {
    if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
    console.error('[submitPermohonanGuruBantuAction]', error)
    return { success: false, error: 'Permohonan gagal dikirim. Silakan coba lagi.', code: 'INTERNAL_ERROR' }
  }
}
