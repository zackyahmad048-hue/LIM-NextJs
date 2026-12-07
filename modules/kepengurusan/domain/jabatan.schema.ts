// modules/kepengurusan/domain/jabatan.schema.ts
import { z } from 'zod'

export const createJabatanSchema = z.object({
  unitId: z.string().cuid({ message: 'Unit tidak valid' }),
  bidangId: z.string().cuid({ message: 'Bidang tidak valid' }).optional(),
  namaJabatan: z.string().trim().min(1, 'Nama jabatan wajib diisi').max(150),
  urutanTampilan: z.number().int().min(0, 'Urutan tampilan tidak valid').default(0),
})

export type CreateJabatanInput = z.infer<typeof createJabatanSchema>

export const updateJabatanSchema = createJabatanSchema.partial()
export type UpdateJabatanInput = z.infer<typeof updateJabatanSchema>
