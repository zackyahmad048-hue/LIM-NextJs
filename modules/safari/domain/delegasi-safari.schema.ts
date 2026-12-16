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
  kultumDilaksanakan: z.boolean().optional(),
  muasyarohDilaksanakan: z.boolean().optional(),
  imamSubuh: z.boolean().optional(),
  imamDzuhur: z.boolean().optional(),
  imamAshar: z.boolean().optional(),
  imamMaghrib: z.boolean().optional(),
  imamIsya: z.boolean().optional(),
  imamTarawihDilaksanakan: z.boolean().optional(),
  mengajarTpqDilaksanakan: z.boolean().optional(),
  ngajiKupingDilaksanakan: z.boolean().optional(),
  kuliahSubuhDilaksanakan: z.boolean().optional(),
  ziarahMakamDilaksanakan: z.boolean().optional(),
  baktiSosialDilaksanakan: z.boolean().optional(),
  adaKendala: z.boolean().optional(),
  kultumIsi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kultumCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  muasyarohCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  pelajaranTpq: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  ngajiKupingMateri: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kulsubIsi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kulsubCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  ziarahCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  baktiSosialCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kegiatanPositifLain: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kendalaCatatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  catatanUmum: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  kultumJumlahJamaah: z.coerce.number().int().min(0).optional(),
  jumlahSantriTpq: z.coerce.number().int().min(0).optional(),
  kulsubJumlahJamaah: z.coerce.number().int().min(0).optional(),
})

export type CreateJurnalInput = z.infer<typeof createJurnalSchema>