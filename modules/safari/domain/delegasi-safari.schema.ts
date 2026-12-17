// modules/safari/domain/delegasi-safari.schema.ts
import { z } from 'zod'
import { cuidOpsional, enumOpsional } from './schema-helpers'

const teksDelegasiOpsional = z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined))

const teksUpperOpsional = z
  .string()
  .trim()
  .max(200)
  .transform((v) => v.toUpperCase())
  .optional()
  .or(z.literal('').transform(() => undefined))

/** ADR-019 profil: kapitalisasi awal tiap kata, spasi ganda dirapikan. */
function normalisasiNama(v: string): string {
  return v.split(/\s+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
}

const namaLengkapProfil = z
  .string()
  .trim()
  .min(2, 'Nama lengkap wajib diisi')
  .max(200, 'Nama lengkap maksimal 200 karakter')
  .transform(normalisasiNama)

/** ADR-019 profil: pilihan unit pondok (konstanta domain; disimpan sebagai teks tervalidasi). */
export const UNIT_PONDOK_OPTIONS = [
  'PPHMC', 'PPHMA', 'PPHMS', 'PP AL GHUROBA', 'PP ALBAQOROH', 'PPHMP', 'PPMQ', 'PPHY', 'PP AR RISALAH',
] as const

const unitPondokOpsional = z
  .enum(UNIT_PONDOK_OPTIONS)
  .optional()
  .or(z.literal('').transform(() => undefined))

/** ADR-019: teks profil wajib (isi create dan update). */
const teksWajib = (label: string, maks = 200) =>
  z.string().trim().min(1, `${label} wajib diisi`).max(maks, `${label} maksimal ${maks} karakter`)

/**
 * ADR-019: profil delegasi wajib. Bentuk yang sama dipakai create dan update,
 * jadi edit baris lama yang belum lengkap memaksa pelengkap isian.
 */
const profilDelegasi = {
  namaLengkap: namaLengkapProfil,
  asalDaerah: teksWajib('Asal daerah'),
  jenisPondok: z.enum(['INDUK', 'UNIT'], { message: 'Jenis pondok wajib diisi' }),
  kamar: z
    .string()
    .trim()
    .min(1, 'Kamar wajib diisi')
    .max(200, 'Kamar maksimal 200 karakter')
    .transform((v) => v.toUpperCase()),
  titikMukim: teksWajib('Titik mukim'),
  titikDakwah: teksWajib('Titik dakwah'),
  dusun: teksWajib('Dusun'),
  rtRw: z.string().trim().min(1, 'RT/RW wajib diisi').max(20, 'RT/RW maksimal 20 karakter'),
  desaKelurahan: teksWajib('Desa/kelurahan'),
  kecamatan: teksWajib('Kecamatan'),
  kabupatenKota: teksWajib('Kabupaten/kota'),
  namaMediator: teksWajib('Nama mediator'),
}

const dasarDelegasi = z.object({
  ...profilDelegasi,
  noHp: z.string().trim().min(5, 'No HP wajib diisi').max(30, 'No HP maksimal 30 karakter'),
  asalPondok: teksDelegasiOpsional,
  // ADR-019 PR-6c-2: kepemilikan panitia + profil pendaftaran (dari fresh).
  panitiaSafariDaerahId: cuidOpsional,
  kategoriDelegasi: enumOpsional('WAJIB', 'NORMAL', 'QODLO'),
  sertifikasiAlQuran: z.boolean().optional(),
  himpunanPelajar: teksUpperOpsional,
  unitPondok: unitPondokOpsional,
})

const wajibIsiPondok = (val: { jenisPondok?: 'INDUK' | 'UNIT'; himpunanPelajar?: string; unitPondok?: string }, ctx: z.RefinementCtx) => {
  if (val.jenisPondok === 'INDUK' && !val.himpunanPelajar) {
    ctx.addIssue({ code: 'custom', path: ['himpunanPelajar'], message: 'Himpunan pelajar wajib diisi untuk pondok induk' })
  }
  if (val.jenisPondok === 'UNIT' && !val.unitPondok) {
    ctx.addIssue({ code: 'custom', path: ['unitPondok'], message: 'Unit pondok wajib diisi untuk pondok unit' })
  }
}

export const createDelegasiSchema = dasarDelegasi
  .extend({ userId: z.string().trim().min(1, 'User wajib dipilih') })
  .superRefine(wajibIsiPondok)

export type CreateDelegasiInput = z.infer<typeof createDelegasiSchema>

// ADR-019: satu langkah — akun User + DelegasiSafari dibuat bersamaan.
export const createDelegasiDenganAkunSchema = dasarDelegasi
  .extend({ email: z.string().trim().toLowerCase().pipe(z.email('Format email tidak valid')) })
  .superRefine(wajibIsiPondok)

export type CreateDelegasiDenganAkunInput = z.infer<typeof createDelegasiDenganAkunSchema>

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

export const updateDelegasiSchema = z
  .object({
    ...profilDelegasi,
    noHp: z.string().trim().min(5).max(30).optional(),
    asalPondok: teksDelegasiOpsional,
    panitiaSafariDaerahId: cuidOpsional,
    kategoriDelegasi: enumOpsional('WAJIB', 'NORMAL', 'QODLO'),
    sertifikasiAlQuran: z.boolean().optional(),
    himpunanPelajar: teksUpperOpsional,
    unitPondok: unitPondokOpsional,
  })
  .superRefine(wajibIsiPondok)

export type UpdateDelegasiInput = z.infer<typeof updateDelegasiSchema>
