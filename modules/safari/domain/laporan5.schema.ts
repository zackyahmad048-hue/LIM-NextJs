// modules/safari/domain/laporan5.schema.ts
import { z } from 'zod'

export const createLaporan5Schema = z.object({
  unitId: z.string().trim().optional(),
  nomor: z.coerce.number().int().min(1).max(5, 'Nomor laporan harus 1-5'),
  judul: z.string().trim().min(5, 'Judul minimal 5 karakter').max(200),
  isi: z.string().trim().min(10, 'Isi minimal 10 karakter'),
  tanggal: z.coerce.date(),
  status: z.enum(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK']).optional(),
})

export type CreateLaporan5Input = z.infer<typeof createLaporan5Schema>

export const updateLaporan5StatusSchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK']),
})

export type UpdateLaporan5StatusInput = z.infer<typeof updateLaporan5StatusSchema>