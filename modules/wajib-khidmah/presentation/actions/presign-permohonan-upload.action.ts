'use server'

import { randomUUID } from 'node:crypto'
import { headers } from 'next/headers'
import { ApiError } from '@/lib/api/errors'
import { enforceRateLimit } from '@/lib/api/rate-limit'
import { createPresignedPut, getR2Config } from '@/lib/storage/r2'
import {
  UPLOAD_PURPOSE,
  extensionFor,
  presignPermohonanUploadSchema,
} from '@/modules/wajib-khidmah/domain/permohonan-guru-bantu.schema'
import type { ActionResult } from '@/types/api'

type PresignResult = { key: string; uploadUrl: string; contentType: string }

// Publik (tanpa login): form permohonan guru bantu mengunggah berkas langsung ke bucket privat,
// karena total berkas (2 foto + 1 PDF) bisa melebihi batas body request serverless.
export async function presignPermohonanUploadAction(input: unknown): Promise<ActionResult<PresignResult>> {
  const parsed = presignPermohonanUploadSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, code: 'VALIDATION_ERROR' }
  }

  try {
    const h = await headers()
    const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    await enforceRateLimit({ key: ip, prefix: 'permohonan-gb:presign', tokens: 15, window: '10 m' })

    const cfg = getR2Config()
    if (!cfg) throw new ApiError('INTERNAL_ERROR', 'Penyimpanan berkas belum dikonfigurasi', 503)

    const ext = extensionFor(parsed.data.contentType)
    const key = `uploads/${UPLOAD_PURPOSE}/${new Date().getUTCFullYear()}/${randomUUID()}.${ext}`
    const uploadUrl = await createPresignedPut(cfg, {
      key,
      contentType: parsed.data.contentType,
      size: parsed.data.size,
      expiresIn: 900,
    })
    return { success: true, data: { key, uploadUrl, contentType: parsed.data.contentType } }
  } catch (error) {
    if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
    console.error('[presignPermohonanUploadAction]', error)
    return { success: false, error: 'Gagal menyiapkan unggahan berkas', code: 'INTERNAL_ERROR' }
  }
}
