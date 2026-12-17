// modules/safari/domain/delegasi-basecamp.schema.ts
import { z } from 'zod'

export const createDelegasiBasecampSchema = z.object({
  delegasiId: z.string().trim().min(1, 'Delegasi wajib dipilih'),
  basecampId: z.string().trim().min(1, 'Basecamp wajib dipilih'),
  tanggalMasuk: z.coerce.date(),
  tanggalKeluar: z.coerce.date().optional(),
  keterangan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
})

export type CreateDelegasiBasecampInput = z.infer<typeof createDelegasiBasecampSchema>
