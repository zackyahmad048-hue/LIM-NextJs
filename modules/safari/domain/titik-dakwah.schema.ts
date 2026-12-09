// modules/safari/domain/titik-dakwah.schema.ts
import { z } from 'zod'

export const createTitikDakwahSchema = z.object({
  nama: z.string().trim().min(3, 'Nama titik minimal 3 karakter').max(200),
  alamat: z.string().trim().min(5, 'Alamat minimal 5 karakter'),
  provinsi: z.string().trim().min(2),
  kabupaten: z.string().trim().min(2),
  kecamatan: z.string().trim().min(2),
  desa: z.string().trim().min(2),
  dusun: z.string().trim().max(100).optional().or(z.literal('').transform(() => undefined)),
  tipeDakwah: z.enum(['MASJID', 'MUSHOLA', 'LANGGAR', 'LAINNYA']).optional(),
  picNama: z.string().trim().max(100).optional().or(z.literal('').transform(() => undefined)),
  picNoHp: z.string().trim().max(30).optional().or(z.literal('').transform(() => undefined)),
  titikMukimId: z.string().trim().optional().or(z.literal('').transform(() => undefined)),
})

export type CreateTitikDakwahInput = z.infer<typeof createTitikDakwahSchema>