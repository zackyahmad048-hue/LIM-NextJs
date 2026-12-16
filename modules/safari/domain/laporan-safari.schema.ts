// modules/safari/domain/laporan-safari.schema.ts
// ADR-019 PR-6c-1: Zod per jenis laporan, dua varian (simpan draft longgar,
// kirim ketat: semua field wajib, angka boleh 0). Pesan Bahasa Indonesia.
import { z } from 'zod'
import { JENIS_LAPORAN_SAFARI, LAPORAN_SAFARI_FIELDS, type JenisLaporanSafari } from './laporan-safari.types'

// Format periode: pola fresh-start ('1448H') dan pola tahun kalender ('2026', '2026-03').
// Keputusan dicatat di ADR-019 §8 / deskripsi PR-6c-1.
export const periodeLaporanSchema = z
  .string()
  .trim()
  .regex(/^(\d{4}H|\d{4}(-\d{2})?)$/, 'Format periode tidak valid (mis. 1448H atau 2026)')

const panitiaIdOpsional = z.string().cuid({ message: 'Panitia tidak valid' }).optional()

const umumDraft = {
  panitiaSafariDaerahId: panitiaIdOpsional,
  periode: periodeLaporanSchema,
}

export const simpanDraftSchemas: Record<JenisLaporanSafari, z.ZodTypeAny> = {
  'I': z.object({
    ...umumDraft,
    jumlahDelegasiWajib: z.coerce.number().int().min(0).optional(),
    jumlahDelegasiNonWajib: z.coerce.number().int().min(0).optional(),
    jumlahDelegasiQodlo: z.coerce.number().int().min(0).optional(),
    teknisPemberangkatan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    lokasiSafariDakwah: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    titikDakwah: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    titikMukim: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    mckDanFasilitas: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  }),
  'II': z.object({
    ...umumDraft,
    cekKegiatanDelegasi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    konsumsi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    kondisiEkonomiMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    sikapPerhatianPcPwHimasal: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    cekDataDelegasiDanMediator: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    sowanTokohMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  }),
  'III': z.object({
    ...umumDraft,
    tingkatKeagamaanMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    teknisPemantauanPcPwBsr: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    partisipasiMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    perkembanganKegiatanDelegasi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    muasyarahDanAnjangsana: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  }),
  'IV': z.object({
    ...umumDraft,
    laporanHasilSidak: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    tanggapanMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    tingkatDayaSerapMateri: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    perkembanganProgramPanitia: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    perkembanganMuasyarah: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  }),
  'V': z.object({
    ...umumDraft,
    teknisPenutupanDanPemulangan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    validasiDataDelegasi: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    masukanDariMasyarakat: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
    tindakLanjut: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
  }),
}

export const kirimSchemas: Record<JenisLaporanSafari, z.ZodTypeAny> = {
  'I': z.object({
    panitiaSafariDaerahId: z.string().min(1),
    periode: periodeLaporanSchema,
    jumlahDelegasiWajib: z.coerce.number().int().min(0),
    jumlahDelegasiNonWajib: z.coerce.number().int().min(0),
    jumlahDelegasiQodlo: z.coerce.number().int().min(0),
    teknisPemberangkatan: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    lokasiSafariDakwah: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    titikDakwah: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    titikMukim: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    mckDanFasilitas: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
  }),
  'II': z.object({
    panitiaSafariDaerahId: z.string().min(1),
    periode: periodeLaporanSchema,
    cekKegiatanDelegasi: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    konsumsi: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    kondisiEkonomiMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    sikapPerhatianPcPwHimasal: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    cekDataDelegasiDanMediator: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    sowanTokohMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
  }),
  'III': z.object({
    panitiaSafariDaerahId: z.string().min(1),
    periode: periodeLaporanSchema,
    tingkatKeagamaanMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    teknisPemantauanPcPwBsr: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    partisipasiMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    perkembanganKegiatanDelegasi: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    muasyarahDanAnjangsana: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
  }),
  'IV': z.object({
    panitiaSafariDaerahId: z.string().min(1),
    periode: periodeLaporanSchema,
    laporanHasilSidak: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    tanggapanMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    tingkatDayaSerapMateri: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    perkembanganProgramPanitia: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    perkembanganMuasyarah: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
  }),
  'V': z.object({
    panitiaSafariDaerahId: z.string().min(1),
    periode: periodeLaporanSchema,
    teknisPenutupanDanPemulangan: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    validasiDataDelegasi: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    masukanDariMasyarakat: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
    tindakLanjut: z.string().trim().min(1, 'Wajib diisi untuk dikirim').max(2000),
  }),
}

export function isJenisLaporanSafari(value: string): value is JenisLaporanSafari {
  return (JENIS_LAPORAN_SAFARI as readonly string[]).includes(value)
}

/** Ambil nilai field isian dari sebuah baris laporan, untuk divalidasi schema kirim. */
export function fieldValuesOf(jenis: JenisLaporanSafari, row: Record<string, unknown>): Record<string, unknown> {
  const values: Record<string, unknown> = {
    panitiaSafariDaerahId: row.panitiaSafariDaerahId,
    periode: row.periode,
  }
  for (const field of LAPORAN_SAFARI_FIELDS[jenis]) {
    values[field.name] = row[field.name]
  }
  return values
}

export const hapusTerkirimSchema = z.object({
  alasan: z.string().trim().min(10, 'Alasan wajib diisi minimal 10 karakter').max(2000),
})

export type HapusTerkirimInput = z.infer<typeof hapusTerkirimSchema>
