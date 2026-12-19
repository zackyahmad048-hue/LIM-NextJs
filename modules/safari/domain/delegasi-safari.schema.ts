// modules/safari/domain/delegasi-safari.schema.ts
import { z } from 'zod'
import { cuidOpsional } from './schema-helpers'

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

/** Pilihan Kelas delegasi (disimpan sebagai teks tervalidasi). */
export const KELAS_DELEGASI_OPTIONS = [
  "Ma'had Aly Semester I",
  "Ma'had Aly Semester II",
  "Ma'had Aly Semester III",
  "Ma'had Aly Semester IV",
  "Ma'had Aly Semester V",
  "Ma'had Aly Semester VI",
  "Ma'had Aly Semester VII",
  "Ma'had Aly Semester VIII",
  'Lainnya',
] as const

export type KelasDelegasi = (typeof KELAS_DELEGASI_OPTIONS)[number]
export type KategoriDelegasi = 'WAJIB' | 'NORMAL' | 'QODLO'

/**
 * Status delegasi dihitung server dari Kelas (bukan pilihan manual):
 * Semester IV wajib; Semester VI dan Lainnya qodlo; sisanya non-wajib
 * (nilai DB tetap NORMAL).
 */
export function statusDariKelas(kelas: string | null | undefined): KategoriDelegasi {
  if (kelas === "Ma'had Aly Semester IV") return 'WAJIB'
  if (kelas === "Ma'had Aly Semester VI" || kelas === 'Lainnya') return 'QODLO'
  return 'NORMAL'
}

/** Label UI status delegasi; NORMAL tampil sebagai "Non-Wajib" di semua tempat. */
export function labelKategoriDelegasi(kategori: string | null | undefined): string {
  if (kategori === 'WAJIB') return 'Wajib'
  if (kategori === 'QODLO') return 'Qodlo'
  return 'Non-Wajib'
}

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
    .refine((v) => /\d/.test(v), 'Kamar wajib berisi angka')
    .transform((v) => v.toUpperCase()),
  kelas: z.enum(KELAS_DELEGASI_OPTIONS, { message: 'Kelas wajib diisi' }),
  bagian: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((v) => v || undefined)
    .optional(),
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
  // ADR-019 PR-6c-2: kepemilikan panitia + profil pendaftaran (dari fresh).
  panitiaSafariDaerahId: cuidOpsional,
  himpunanPelajar: teksUpperOpsional,
  unitPondok: unitPondokOpsional,
})

const wajibIsiPondok = (
  val: { jenisPondok?: 'INDUK' | 'UNIT'; himpunanPelajar?: string; unitPondok?: string },
  ctx: z.RefinementCtx,
) => {
  if (val.jenisPondok === 'INDUK' && !val.himpunanPelajar) {
    ctx.addIssue({ code: 'custom', path: ['himpunanPelajar'], message: 'Himpunan pelajar wajib diisi untuk pondok induk' })
  }
  if (val.jenisPondok === 'INDUK' && val.unitPondok) {
    ctx.addIssue({ code: 'custom', path: ['unitPondok'], message: 'Unit pondok harus kosong untuk pondok induk' })
  }
  if (val.jenisPondok === 'UNIT' && !val.unitPondok) {
    ctx.addIssue({ code: 'custom', path: ['unitPondok'], message: 'Unit pondok wajib diisi untuk pondok unit' })
  }
  if (val.jenisPondok === 'UNIT' && val.himpunanPelajar) {
    ctx.addIssue({ code: 'custom', path: ['himpunanPelajar'], message: 'Himpunan pelajar harus kosong untuk pondok unit' })
  }
}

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
    panitiaSafariDaerahId: cuidOpsional,
    himpunanPelajar: teksUpperOpsional,
    unitPondok: unitPondokOpsional,
  })
  .superRefine(wajibIsiPondok)

export type UpdateDelegasiInput = z.infer<typeof updateDelegasiSchema>
