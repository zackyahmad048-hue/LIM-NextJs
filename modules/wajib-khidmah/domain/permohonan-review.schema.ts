import { z } from 'zod'

export const reviewPermohonanSchema = z
  .object({
    permohonanId: z.string().trim().min(1),
    action: z.enum(['approve', 'reject']),
    // Dipakai membuat akun LEMBAGA_EKSTERNAL saat approve; tautan reset password dikirim ke alamat ini.
    email: z.preprocess(
      (v) => (typeof v === 'string' ? (v.trim().toLowerCase() || undefined) : v),
      z.email('Format email tidak valid').optional()
    ),
    catatan: z
      .string()
      .trim()
      .max(1000)
      .optional()
      .or(z.literal('').transform(() => undefined)),
  })
  .superRefine((v, ctx) => {
    if (v.action === 'approve' && !v.email) {
      ctx.addIssue({ code: 'custom', path: ['email'], message: 'Email lembaga wajib diisi saat menyetujui' })
    }
  })

export type ReviewPermohonanInput = z.infer<typeof reviewPermohonanSchema>
