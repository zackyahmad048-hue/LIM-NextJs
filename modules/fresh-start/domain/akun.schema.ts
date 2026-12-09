import { z } from 'zod'

export const simpanAkunSchema = z.object({
  nama: z.string().trim().min(1, 'Nama wajib diisi').max(100),
  email: z.string().trim().toLowerCase().email('Email tidak valid'),
  jenisAkun: z.enum(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN', 'PANITIA_SAFARI_DAERAH']),
  panitiaSafariDaerahId: z.string().trim().optional().transform((value) => value || null),
})

export type SimpanAkunInput = z.infer<typeof simpanAkunSchema>
