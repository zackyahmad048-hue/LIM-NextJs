// modules/safari/domain/jurnal-safari.schema.ts
// ADR-019 PR-6c-2: schema kirim jurnal E-Jurnal (langsung terkirim, tanpa draft).
// Semua boolean butir wajib; field turunan wajib hanya bila kegiatannya dilaksanakan.
import { z } from 'zod'

const teksOpsional = z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined))
const angkaOpsional = z.coerce.number().int().min(0).optional()

export const kirimJurnalSchema = z
  .object({
    delegasiId: z.string().trim().min(1).optional(),
    tanggal: z.coerce.date(),
    kultumDilaksanakan: z.boolean(),
    kultumIsi: teksOpsional,
    kultumJumlahJamaah: angkaOpsional,
    kultumCatatan: teksOpsional,
    muasyarohDilaksanakan: z.boolean(),
    muasyarohCatatan: teksOpsional,
    imamSubuh: z.boolean(),
    imamDzuhur: z.boolean(),
    imamAshar: z.boolean(),
    imamMaghrib: z.boolean(),
    imamIsya: z.boolean(),
    imamTarawihDilaksanakan: z.boolean(),
    mengajarTpqDilaksanakan: z.boolean(),
    jumlahSantriTpq: angkaOpsional,
    pelajaranTpq: teksOpsional,
    ngajiKupingDilaksanakan: z.boolean(),
    ngajiKupingMateri: teksOpsional,
    kuliahSubuhDilaksanakan: z.boolean(),
    kulsubIsi: teksOpsional,
    kulsubJumlahJamaah: angkaOpsional,
    kulsubCatatan: teksOpsional,
    ziarahMakamDilaksanakan: z.boolean(),
    ziarahCatatan: teksOpsional,
    baktiSosialDilaksanakan: z.boolean(),
    baktiSosialCatatan: teksOpsional,
    kegiatanPositifLain: teksOpsional,
    adaKendala: z.boolean(),
    kendalaCatatan: teksOpsional,
    catatanUmum: teksOpsional,
  })
  .superRefine((val, ctx) => {
    const wajibBilaDilaksanakan = (dilaksanakan: boolean, value: unknown, path: string, pesan: string) => {
      if (dilaksanakan && (value === undefined || value === '')) {
        ctx.addIssue({ code: 'custom', path: [path], message: pesan })
      }
    }
    wajibBilaDilaksanakan(val.kultumDilaksanakan, val.kultumIsi, 'kultumIsi', 'Isi kultum wajib diisi bila kultum dilaksanakan')
    wajibBilaDilaksanakan(val.kuliahSubuhDilaksanakan, val.kulsubIsi, 'kulsubIsi', 'Isi kuliah subuh wajib diisi bila dilaksanakan')
    wajibBilaDilaksanakan(val.mengajarTpqDilaksanakan, val.pelajaranTpq, 'pelajaranTpq', 'Pelajaran TPQ wajib diisi bila dilaksanakan')
    wajibBilaDilaksanakan(val.ngajiKupingDilaksanakan, val.ngajiKupingMateri, 'ngajiKupingMateri', 'Materi ngaji kuping wajib diisi bila dilaksanakan')
    wajibBilaDilaksanakan(val.adaKendala, val.kendalaCatatan, 'kendalaCatatan', 'Kendala wajib dijelaskan bila ada kendala')
  })

export type KirimJurnalInput = z.infer<typeof kirimJurnalSchema>

/** Perubahan jurnal oleh pengelola: tanpa delegasiId/tanggal (kunci identitas DB). */
export const perbaikiJurnalSchema = z.object({
  kultumDilaksanakan: z.boolean().optional(),
  kultumIsi: teksOpsional,
  kultumJumlahJamaah: angkaOpsional,
  kultumCatatan: teksOpsional,
  muasyarohDilaksanakan: z.boolean().optional(),
  muasyarohCatatan: teksOpsional,
  imamSubuh: z.boolean().optional(),
  imamDzuhur: z.boolean().optional(),
  imamAshar: z.boolean().optional(),
  imamMaghrib: z.boolean().optional(),
  imamIsya: z.boolean().optional(),
  imamTarawihDilaksanakan: z.boolean().optional(),
  mengajarTpqDilaksanakan: z.boolean().optional(),
  jumlahSantriTpq: angkaOpsional,
  pelajaranTpq: teksOpsional,
  ngajiKupingDilaksanakan: z.boolean().optional(),
  ngajiKupingMateri: teksOpsional,
  kuliahSubuhDilaksanakan: z.boolean().optional(),
  kulsubIsi: teksOpsional,
  kulsubJumlahJamaah: angkaOpsional,
  kulsubCatatan: teksOpsional,
  ziarahMakamDilaksanakan: z.boolean().optional(),
  ziarahCatatan: teksOpsional,
  baktiSosialDilaksanakan: z.boolean().optional(),
  baktiSosialCatatan: teksOpsional,
  kegiatanPositifLain: teksOpsional,
  adaKendala: z.boolean().optional(),
  kendalaCatatan: teksOpsional,
  catatanUmum: teksOpsional,
})

export type PerbaikiJurnalInput = z.infer<typeof perbaikiJurnalSchema>

export const hapusJurnalSchema = z.object({
  alasan: z.string().trim().min(10, 'Alasan wajib diisi minimal 10 karakter').max(2000),
})

export type HapusJurnalInput = z.infer<typeof hapusJurnalSchema>
