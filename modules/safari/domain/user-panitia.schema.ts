// modules/safari/domain/user-panitia.schema.ts
// ADR-019 PR-6c-2: tautkan akun panitia ke PanitiaSafariDaerah (hanya OWNER/ADMIN_SEKRETARIAT).
import { z } from 'zod'

export const tautkanAkunSchema = z.object({
  userId: z.string().trim().min(1, 'User wajib dipilih'),
  panitiaSafariDaerahId: z.string().cuid({ message: 'Panitia tidak valid' }),
})

export type TautkanAkunInput = z.infer<typeof tautkanAkunSchema>

export const lepasTautanSchema = z.object({
  userId: z.string().trim().min(1, 'User wajib dipilih'),
})

export type LepasTautanInput = z.infer<typeof lepasTautanSchema>
