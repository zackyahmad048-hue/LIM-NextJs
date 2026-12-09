import { z } from 'zod'

export const stringOptional = z.string().trim().max(2000).optional().or(z.literal('')).transform((val) => (val === '' ? undefined : val))

export const jurnalSchema = z.object({
  delegasiId: z.string().trim().min(1, 'Delegasi wajib dipilih'),
  tanggal: z.preprocess(
    (val) => (val instanceof Date ? val : new Date(val as string)),
    z.date()
  ),
  kultum: z.object({
    dilaksanakan: z.boolean(),
    isi: stringOptional,
    jumlahJamaah: z.number().int().min(0).optional().or(z.literal(0)),
    catatan: stringOptional,
  }),
  muasyaroh: z.object({
    dilaksanakan: z.boolean(),
    catatan: stringOptional,
  }),
  imam: z.object({
    subuh: z.boolean(),
    dzuhur: z.boolean(),
    ashar: z.boolean(),
    maghrib: z.boolean(),
    isya: z.boolean(),
  }),
  tarawih: z.object({
    dilaksanakan: z.boolean(),
  }),
  tpq: z.object({
    dilaksanakan: z.boolean(),
    jumlahSantri: z.number().int().min(0).optional().or(z.literal(0)),
    pelajaran: z.string().trim().max(200).optional().or(z.literal('')).transform((val) => (val === '' ? undefined : val)),
  }),
  kuliahSubuh: z.object({
    dilaksanakan: z.boolean(),
    isi: stringOptional,
    jumlahJamaah: z.number().int().min(0).optional().or(z.literal(0)),
    catatan: stringOptional,
  }),
  ziarah: z.object({
    dilaksanakan: z.boolean(),
    catatan: stringOptional,
  }),
  bakti: z.object({
    dilaksanakan: z.boolean(),
    catatan: stringOptional,
  }),
  kendala: z.object({
    ada: z.boolean(),
    catatan: stringOptional,
  }),
})

export type JurnalInput = z.infer<typeof jurnalSchema>

export const jurnalDefault = {
  kultum: {
    dilaksanakan: false,
    isi: undefined as string | undefined,
    jumlahJamaah: undefined as number | undefined,
    catatan: undefined as string | undefined,
  },
  muasyaroh: { dilaksanakan: false, catatan: undefined },
  imam: { subuh: false, dzuhur: false, ashar: false, maghrib: false, isya: false },
  tarawih: { dilaksanakan: false },
  tpq: { dilaksanakan: false, jumlahSantri: undefined, pelajaran: undefined },
  kuliahSubuh: { dilaksanakan: false, isi: undefined, jumlahJamaah: undefined, catatan: undefined },
  ziarah: { dilaksanakan: false, catatan: undefined },
  bakti: { dilaksanakan: false, catatan: undefined },
  kendala: { ada: false, catatan: undefined },
}