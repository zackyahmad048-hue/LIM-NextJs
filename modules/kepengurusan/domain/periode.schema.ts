// modules/kepengurusan/domain/periode.schema.ts
import { z } from 'zod'

const periodeBaseSchema = z.object({
  namaPeriode: z.string().trim().min(1, 'Nama periode wajib diisi').max(100),
  tahunMulai: z.number().int().min(1900, 'Tahun mulai tidak valid').max(2100, 'Tahun mulai tidak valid'),
  tahunSelesai: z.number().int().min(1900, 'Tahun selesai tidak valid').max(2100, 'Tahun selesai tidak valid'),
  isActive: z.boolean().default(false),
})

export const createPeriodeSchema = periodeBaseSchema.refine((data) => data.tahunSelesai >= data.tahunMulai, {
  message: 'Tahun selesai tidak boleh lebih kecil dari tahun mulai',
  path: ['tahunSelesai'],
})

export type CreatePeriodeInput = z.infer<typeof createPeriodeSchema>

export const updatePeriodeSchema = periodeBaseSchema.partial()
export type UpdatePeriodeInput = z.infer<typeof updatePeriodeSchema>
