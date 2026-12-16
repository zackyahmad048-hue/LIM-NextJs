// modules/safari/domain/delegasi-safari.schema.ts
import { z } from 'zod'
import { cuidOpsional, enumOpsional } from './schema-helpers'

const teksDelegasiOpsional = z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined))

const dasarDelegasi = z.object({
  titikMukimId: z.string().trim().min(1, 'Titik mukim wajib dipilih'),
  titikDakwahId: z.string().trim().min(1, 'Titik dakwah wajib dipilih'),
  namaLengkap: z.string().trim().min(2).max(200),
  noHp: z.string().trim().min(5).max(30),
  asalPondok: teksDelegasiOpsional,
  // ADR-019 PR-6c-2: kepemilikan panitia + profil pendaftaran (dari fresh).
  panitiaSafariDaerahId: cuidOpsional,
  kategoriDelegasi: enumOpsional('WAJIB', 'NORMAL', 'QODLO'),
  sertifikasiAlQuran: z.boolean().optional(),
  asalDaerah: teksDelegasiOpsional,
  jenisPondok: enumOpsional('INDUK', 'UNIT'),
  himpunanPelajar: teksDelegasiOpsional,
  unitPondok: teksDelegasiOpsional,
  kamar: teksDelegasiOpsional,
  dusun: teksDelegasiOpsional,
  rtRw: z.string().trim().max(20).optional().or(z.literal('').transform(() => undefined)),
  desa: teksDelegasiOpsional,
  kecamatan: teksDelegasiOpsional,
  kabupatenKota: teksDelegasiOpsional,
  namaMediator: teksDelegasiOpsional,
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
    namaLengkap: z.string().trim().min(2).max(200).optional(),
    noHp: z.string().trim().min(5).max(30).optional(),
    asalPondok: teksDelegasiOpsional,
    panitiaSafariDaerahId: cuidOpsional,
    kategoriDelegasi: enumOpsional('WAJIB', 'NORMAL', 'QODLO'),
    sertifikasiAlQuran: z.boolean().optional(),
    asalDaerah: teksDelegasiOpsional,
    jenisPondok: enumOpsional('INDUK', 'UNIT'),
    himpunanPelajar: teksDelegasiOpsional,
    unitPondok: teksDelegasiOpsional,
    kamar: teksDelegasiOpsional,
    dusun: teksDelegasiOpsional,
    rtRw: z.string().trim().max(20).optional().or(z.literal('').transform(() => undefined)),
    desa: teksDelegasiOpsional,
    kecamatan: teksDelegasiOpsional,
    kabupatenKota: teksDelegasiOpsional,
    namaMediator: teksDelegasiOpsional,
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), { message: 'Tidak ada perubahan' })

export type UpdateDelegasiInput = z.infer<typeof updateDelegasiSchema>
