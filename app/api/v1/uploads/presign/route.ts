import { z } from 'zod'
import { randomUUID } from 'node:crypto'
import { getR2Config, createPresignedPut } from '@/lib/storage/r2'
import { createApiHandler, jsonOk, jsonValidationError, requireApiKeyPermission, ApiError } from '@/lib/api'

const ALLOWED: Record<string, { ext: string; maxBytes: number }> = {
  'application/pdf': { ext: 'pdf', maxBytes: 5 * 1024 * 1024 },
  'image/jpeg': { ext: 'jpg', maxBytes: 2 * 1024 * 1024 },
  'image/png': { ext: 'png', maxBytes: 2 * 1024 * 1024 },
}

const bodySchema = z.object({
  filename: z.string().trim().min(1).max(255).optional(),
  contentType: z.enum(['application/pdf', 'image/jpeg', 'image/png']),
  size: z.number().int().positive(),
  purpose: z.enum(['letter-attachment']).default('letter-attachment'),
})

export const POST = createApiHandler(
  {
    auth: 'required',
    idempotent: true,
    rateLimit: { prefix: 'uploads:presign', tokens: 30, window: '1 m' },
  },
  async ({ request, requestId, principal }) => {
    if (!principal) throw new Error('unreachable')
    requireApiKeyPermission(principal, 'uploads', 'write')

    const body = await request.json().catch(() => null)
    const parsed = bodySchema.safeParse(body)
    if (!parsed.success) return jsonValidationError(parsed.error.flatten().fieldErrors, requestId)

    const rule = ALLOWED[parsed.data.contentType]
    if (!rule) {
      return jsonValidationError({ contentType: ['Tipe file tidak diizinkan'] }, requestId)
    }
    if (parsed.data.size > rule.maxBytes) {
      return jsonValidationError({ size: [`Ukuran file melebihi batas (${rule.maxBytes} bytes)`] }, requestId)
    }

    const cfg = getR2Config()
    if (!cfg) {
      throw new ApiError('INTERNAL_ERROR', 'Penyimpanan berkas belum dikonfigurasi', 503)
    }

    const key = `uploads/${parsed.data.purpose}/${new Date().getUTCFullYear()}/${randomUUID()}.${rule.ext}`
    const uploadUrl = await createPresignedPut(cfg, {
      key,
      contentType: parsed.data.contentType,
      size: parsed.data.size,
    })

    return jsonOk(
      {
        key,
        uploadUrl,
        expiresIn: 3600,
        method: 'PUT' as const,
        headers: { 'Content-Type': parsed.data.contentType },
        maxBytes: rule.maxBytes,
      },
      requestId,
      { status: 201 }
    )
  }
)

export const OPTIONS = createApiHandler({ auth: 'public' }, async () => new Response(null, { status: 204 }))
