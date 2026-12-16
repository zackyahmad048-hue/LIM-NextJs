// modules/safari/domain/jurnal-safari.schema.ts
// ADR-019 PR-6c-2: schema kirim jurnal E-Jurnal (langsung terkirim, tanpa draft).
// Semua boolean butir wajib; field turunan wajib hanya bila kegiatannya dilaksanakan.
import { z } from 'zod'

const teksOpsional = z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined))

// Pada skema perbaiki, teks menerima null secara eksplisit (= kosongkan -> NULL);
// undefined berarti tidak diubah. String kosong dari form juga diperlakukan kosongkan di application.
const teksPerbaiki = z.string().trim().max(2000).nullable().optional()
const angkaOpsional = z.coerce.number().int().min(0).optional()

/** Field jurnal (dipisah dari schema agar test bisa membandingkan daftar form). */
export const jurnalFields = z.object({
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

export const kirimJurnalSchema = jurnalFields.superRefine((val, ctx) => {
  for (const issue of konsistensiJurnalIssues(val)) {
    ctx.addIssue({ code: 'custom', path: [issue.path], message: issue.message })
  }
})

export interface KonsistensiJurnalIssue { path: string; message: string }

/** Aturan konsistensi jurnal yang sama untuk kirim dan perbaiki (setelah merge). */
export function konsistensiJurnalIssues(val: {
  kultumDilaksanakan?: boolean
  kultumIsi?: string | null
  kuliahSubuhDilaksanakan?: boolean
  kulsubIsi?: string | null
  mengajarTpqDilaksanakan?: boolean
  pelajaranTpq?: string | null
  ngajiKupingDilaksanakan?: boolean
  ngajiKupingMateri?: string | null
  adaKendala?: boolean
  kendalaCatatan?: string | null
}): KonsistensiJurnalIssue[] {
  const issues: KonsistensiJurnalIssue[] = []
  const wajibBila = (dilaksanakan: boolean | undefined, value: string | null | undefined, path: string, pesan: string) => {
    if (dilaksanakan && (value === undefined || value === null || value === '')) {
      issues.push({ path, message: pesan })
    }
  }
  wajibBila(val.kultumDilaksanakan, val.kultumIsi, 'kultumIsi', 'Isi kultum wajib diisi bila kultum dilaksanakan')
  wajibBila(val.kuliahSubuhDilaksanakan, val.kulsubIsi, 'kulsubIsi', 'Isi kuliah subuh wajib diisi bila dilaksanakan')
  wajibBila(val.mengajarTpqDilaksanakan, val.pelajaranTpq, 'pelajaranTpq', 'Pelajaran TPQ wajib diisi bila dilaksanakan')
  wajibBila(val.ngajiKupingDilaksanakan, val.ngajiKupingMateri, 'ngajiKupingMateri', 'Materi ngaji kuping wajib diisi bila dilaksanakan')
  wajibBila(val.adaKendala, val.kendalaCatatan, 'kendalaCatatan', 'Kendala wajib dijelaskan bila ada kendala')
  return issues
}

export type KirimJurnalInput = z.infer<typeof kirimJurnalSchema>

/** Perubahan jurnal oleh pengelola: tanpa delegasiId/tanggal (kunci identitas DB). */
export const perbaikiJurnalSchema = z.object({
  kultumDilaksanakan: z.boolean().optional(),
  kultumIsi: teksPerbaiki,
  kultumJumlahJamaah: angkaOpsional,
  kultumCatatan: teksPerbaiki,
  muasyarohDilaksanakan: z.boolean().optional(),
  muasyarohCatatan: teksPerbaiki,
  imamSubuh: z.boolean().optional(),
  imamDzuhur: z.boolean().optional(),
  imamAshar: z.boolean().optional(),
  imamMaghrib: z.boolean().optional(),
  imamIsya: z.boolean().optional(),
  imamTarawihDilaksanakan: z.boolean().optional(),
  mengajarTpqDilaksanakan: z.boolean().optional(),
  jumlahSantriTpq: angkaOpsional,
  pelajaranTpq: teksPerbaiki,
  ngajiKupingDilaksanakan: z.boolean().optional(),
  ngajiKupingMateri: teksPerbaiki,
  kuliahSubuhDilaksanakan: z.boolean().optional(),
  kulsubIsi: teksPerbaiki,
  kulsubJumlahJamaah: angkaOpsional,
  kulsubCatatan: teksPerbaiki,
  ziarahMakamDilaksanakan: z.boolean().optional(),
  ziarahCatatan: teksPerbaiki,
  baktiSosialDilaksanakan: z.boolean().optional(),
  baktiSosialCatatan: teksPerbaiki,
  kegiatanPositifLain: teksPerbaiki,
  adaKendala: z.boolean().optional(),
  kendalaCatatan: teksPerbaiki,
  catatanUmum: teksPerbaiki,
})

export type PerbaikiJurnalInput = z.infer<typeof perbaikiJurnalSchema>

export const hapusJurnalSchema = z.object({
  alasan: z.string().trim().min(10, 'Alasan wajib diisi minimal 10 karakter').max(2000),
})

export type HapusJurnalInput = z.infer<typeof hapusJurnalSchema>
