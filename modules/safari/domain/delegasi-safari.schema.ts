// modules/safari/domain/delegasi-safari.schema.ts
import { z } from 'zod'

export const createDelegasiSchema = z.object({
  titikMukimId: z.string().trim().min(1, 'Titik mukim wajib dipilih'),
  titikDakwahId: z.string().trim().min(1, 'Titik dakwah wajib dipilih'),
  userId: z.string().trim().min(1, 'User wajib dipilih'),
  namaLengkap: z.string().trim().min(2).max(200),
  noHp: z.string().trim().min(5).max(30),
  asalPondok: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
})

export type CreateDelegasiInput = z.infer<typeof createDelegasiSchema>

export const createJurnalSchema = z.object({
  delegasiId: z.string().trim().min(1),
  tanggal: z.coerce.date(),
  kegiatan: z.string().trim().min(5, 'Kegiatan minimal 5 karakter'),
  jenisKegiatan: z.enum([
    'KULTUM',
    'MUASAROH',
    'IMAM_TARAWIH',
    'TPQ_MADIN',
    'NGAJI_KUPING',
    'KUPPUR_HAI',
    'ZIARAH',
    'BAKTIF_SOSIAL',
    'KEGIATAN_LAINNYA'
  ]),
  lokasi: z.enum(['TITIK_MUKIM', 'TITIK_DAKWAH']),
  jumlahJamaah: z.coerce.number().int().min(0).optional(),
  catatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
})

export type CreateJurnalInput = z.infer<typeof createJurnalSchema>