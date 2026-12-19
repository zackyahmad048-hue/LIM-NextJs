// modules/safari/domain/jurnal-safari.schema.ts
// ADR-019 PR-6c-2 + rancangan Owner 17 Des 2026: schema kirim jurnal E-Jurnal
// (langsung terkirim, tanpa draft). Satu form: semua isian dikirim sekaligus.
// Field turunan wajib hanya bila kegiatannya dilaksanakan. `adaKendala`
// diturunkan server dari teks kendala (tidak dikirim form).
import { z } from 'zod'

// Keputusan D18: pertanyaan ya/tidak yang belum dijawab ditolak server dengan
// pesan di bawah pertanyaannya, bukan dihitung sebagai "Tidak".
const yaTidak = z.boolean({ error: 'Pilih Ya atau Tidak' })

const teksOpsional = z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined))

// Pada skema perbaiki, teks menerima null secara eksplisit (= kosongkan -> NULL);
// undefined berarti tidak diubah. String kosong dari form juga diperlakukan kosongkan di application.
const teksPerbaiki = z.string().trim().max(2000).nullable().optional()
const angkaOpsional = z.coerce.number().int().min(0).optional()

/** Field jurnal (dipisah dari schema agar test bisa membandingkan daftar form). */
export const jurnalFields = z.object({
  delegasiId: z.string().trim().min(1).optional(),
  tanggal: z.coerce.date(),
  kultumDilaksanakan: yaTidak,
  kultumIsi: teksOpsional,
  muasyarohDilaksanakan: yaTidak,
  muasyarohCatatan: teksOpsional,
  imamSubuh: yaTidak,
  imamDzuhur: yaTidak,
  imamAshar: yaTidak,
  imamMaghrib: yaTidak,
  imamIsya: yaTidak,
  imamTarawihDilaksanakan: yaTidak,
  mengajarTpqDilaksanakan: yaTidak,
  pelajaranTpq: teksOpsional,
  jumlahSantriTpq: angkaOpsional,
  ngajiKupingDilaksanakan: yaTidak,
  ngajiKupingMateri: teksOpsional,
  kuliahSubuhDilaksanakan: yaTidak,
  kulsubIsi: teksOpsional,
  ziarahMakamDilaksanakan: yaTidak,
  ziarahCatatan: teksOpsional,
  baktiSosialDilaksanakan: yaTidak,
  baktiSosialCatatan: teksOpsional,
  kegiatanPositifLain: teksOpsional,
  kendalaCatatan: z.string().trim().min(1, 'Kendala wajib diisi').max(2000),
  catatanUmum: z.string().trim().min(1, 'Catatan wajib diisi').max(2000),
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
  muasyarohDilaksanakan?: boolean
  muasyarohCatatan?: string | null
  kuliahSubuhDilaksanakan?: boolean
  kulsubIsi?: string | null
  mengajarTpqDilaksanakan?: boolean
  pelajaranTpq?: string | null
  jumlahSantriTpq?: number | null
  ngajiKupingDilaksanakan?: boolean
  ngajiKupingMateri?: string | null
  kendalaCatatan?: string | null
  catatanUmum?: string | null
}): KonsistensiJurnalIssue[] {
  const issues: KonsistensiJurnalIssue[] = []
  const wajibBila = (dilaksanakan: boolean | undefined, value: string | number | null | undefined, path: string, pesan: string) => {
    if (dilaksanakan && (value === undefined || value === null || value === '')) {
      issues.push({ path, message: pesan })
    }
  }
  wajibBila(val.kultumDilaksanakan, val.kultumIsi, 'kultumIsi', 'Materi kultum wajib diisi bila kultum dilaksanakan')
  wajibBila(
    val.muasyarohDilaksanakan,
    val.muasyarohCatatan,
    'muasyarohCatatan',
    'Muasyaroh wajib diisi ke siapa / anjangsana ke rumah siapa',
  )
  wajibBila(val.kuliahSubuhDilaksanakan, val.kulsubIsi, 'kulsubIsi', 'Materi kuliah subuh wajib diisi bila dilaksanakan')
  wajibBila(val.mengajarTpqDilaksanakan, val.pelajaranTpq, 'pelajaranTpq', 'Materi TPQ wajib diisi bila dilaksanakan')
  wajibBila(val.mengajarTpqDilaksanakan, val.jumlahSantriTpq, 'jumlahSantriTpq', 'Jumlah santri wajib diisi bila mengajar TPQ')
  wajibBila(
    val.ngajiKupingDilaksanakan,
    val.ngajiKupingMateri,
    'ngajiKupingMateri',
    'Materi ngaji kuping wajib diisi bila dilaksanakan',
  )
  if (!val.kendalaCatatan?.trim()) {
    issues.push({ path: 'kendalaCatatan', message: 'Kendala wajib diisi' })
  }
  if (!val.catatanUmum?.trim()) {
    issues.push({ path: 'catatanUmum', message: 'Catatan wajib diisi' })
  }
  return issues
}

export type KirimJurnalInput = z.infer<typeof kirimJurnalSchema>

/** Data yang disimpan: input form + `adaKendala` yang diturunkan server. */
export type KirimJurnalData = Omit<KirimJurnalInput, 'delegasiId'> & {
  delegasiId: string
  adaKendala: boolean
}

/** Perubahan jurnal oleh pengelola: tanpa delegasiId/tanggal (kunci identitas DB). */
export const perbaikiJurnalSchema = z.object({
  kultumDilaksanakan: z.boolean().optional(),
  kultumIsi: teksPerbaiki,
  muasyarohDilaksanakan: z.boolean().optional(),
  muasyarohCatatan: teksPerbaiki,
  imamSubuh: z.boolean().optional(),
  imamDzuhur: z.boolean().optional(),
  imamAshar: z.boolean().optional(),
  imamMaghrib: z.boolean().optional(),
  imamIsya: z.boolean().optional(),
  imamTarawihDilaksanakan: z.boolean().optional(),
  mengajarTpqDilaksanakan: z.boolean().optional(),
  pelajaranTpq: teksPerbaiki,
  jumlahSantriTpq: angkaOpsional,
  ngajiKupingDilaksanakan: z.boolean().optional(),
  ngajiKupingMateri: teksPerbaiki,
  kuliahSubuhDilaksanakan: z.boolean().optional(),
  kulsubIsi: teksPerbaiki,
  ziarahMakamDilaksanakan: z.boolean().optional(),
  ziarahCatatan: teksPerbaiki,
  baktiSosialDilaksanakan: z.boolean().optional(),
  baktiSosialCatatan: teksPerbaiki,
  kegiatanPositifLain: teksPerbaiki,
  kendalaCatatan: teksPerbaiki,
  catatanUmum: teksPerbaiki,
})

export type PerbaikiJurnalInput = z.infer<typeof perbaikiJurnalSchema>

/** Data perbaiki: input + `adaKendala` turunan server. */
export type PerbaikiJurnalData = PerbaikiJurnalInput & { adaKendala?: boolean }

export const hapusJurnalSchema = z.object({
  alasan: z.string().trim().min(10, 'Alasan wajib diisi minimal 10 karakter').max(2000),
})

export type HapusJurnalInput = z.infer<typeof hapusJurnalSchema>
