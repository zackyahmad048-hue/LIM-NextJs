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

// FormData browser mengirim kunci bertitik ("kultum.dilaksanakan"),
// checkbox hanya hadir bila dicentang ("on"), dan angka sebagai string.
// Ubah ke bentuk bersarang bertipe yang dimengerti jurnalSchema.
export function jurnalDariFormData(raw: Record<string, unknown>) {
  const str = (key: string) => (typeof raw[key] === 'string' ? raw[key] : undefined)
  const bool = (key: string) => raw[key] === 'on' || raw[key] === 'true'
  const num = (key: string) => {
    const v = raw[key]
    if (v === undefined || v === '') return undefined
    const n = Number(v)
    return Number.isFinite(n) ? n : undefined
  }

  return {
    delegasiId: str('delegasiId'),
    tanggal: str('tanggal'),
    kultum: {
      dilaksanakan: bool('kultum.dilaksanakan'),
      isi: str('kultum.isi'),
      jumlahJamaah: num('kultum.jumlahJamaah'),
      catatan: str('kultum.catatan'),
    },
    muasyaroh: {
      dilaksanakan: bool('muasyaroh.dilaksanakan'),
      catatan: str('muasyaroh.catatan'),
    },
    imam: {
      subuh: bool('imam.subuh'),
      dzuhur: bool('imam.dzuhur'),
      ashar: bool('imam.ashar'),
      maghrib: bool('imam.maghrib'),
      isya: bool('imam.isya'),
    },
    tarawih: { dilaksanakan: bool('tarawih.dilaksanakan') },
    tpq: {
      dilaksanakan: bool('tpq.dilaksanakan'),
      jumlahSantri: num('tpq.jumlahSantri'),
      pelajaran: str('tpq.pelajaran'),
    },
    kuliahSubuh: {
      dilaksanakan: bool('kuliahSubuh.dilaksanakan'),
      isi: str('kuliahSubuh.isi'),
      jumlahJamaah: num('kuliahSubuh.jumlahJamaah'),
      catatan: str('kuliahSubuh.catatan'),
    },
    ziarah: {
      dilaksanakan: bool('ziarah.dilaksanakan'),
      catatan: str('ziarah.catatan'),
    },
    bakti: {
      dilaksanakan: bool('bakti.dilaksanakan'),
      catatan: str('bakti.catatan'),
    },
    kendala: {
      ada: bool('kendala.ada'),
      catatan: str('kendala.catatan'),
    },
  }
}

export const delegasiBaruSchema = z.object({
  namaDelegasi: z.string().trim().min(1, 'Nama delegasi wajib diisi').max(200),
  panitiaSafariDaerahId: z.string().min(1, 'Pilih panitia safari daerah'),
  titikDakwah: z.string().trim().min(1, 'Titik dakwah wajib diisi').max(200),
  titikMukim: z.string().trim().min(1, 'Titik mukim wajib diisi').max(200),
  namaMediator: z.string().trim().min(1, 'Nama mediator wajib diisi').max(200),
})

export type DelegasiBaruInput = z.infer<typeof delegasiBaruSchema>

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