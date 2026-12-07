// modules/kepengurusan/domain/penugasan-struktural.schema.ts
import { z } from 'zod'

export const createPenugasanStrukturalSchema = z.object({
  userId: z.string().cuid({ message: 'User tidak valid' }),
  jabatanId: z.string().cuid({ message: 'Jabatan tidak valid' }),
  periodeId: z.string().cuid({ message: 'Periode tidak valid' }),
  tanggalMulai: z.string().datetime({ message: 'Tanggal mulai tidak valid' }).optional(),
  tanggalSelesai: z.string().datetime({ message: 'Tanggal selesai tidak valid' }).optional(),
  isActive: z.boolean().default(true),
})

export type CreatePenugasanStrukturalInput = z.infer<typeof createPenugasanStrukturalSchema>

export const updatePenugasanStrukturalSchema = createPenugasanStrukturalSchema.partial()
export type UpdatePenugasanStrukturalInput = z.infer<typeof updatePenugasanStrukturalSchema>
