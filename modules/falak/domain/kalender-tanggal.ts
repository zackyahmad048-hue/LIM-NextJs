// modules/falak/domain/kalender-tanggal.ts
// Konversi tanggal Masehi ke kalender Hijri (data NU Online) dan Jawa (Betaljemur).
import primbon from '@damarkuncoro/primbon'
import { z } from 'zod'
import kalenderHijri from './data/hijri-calendar.json'

// Sumber: https://app.nu.or.id/hijri-calendar.json — version 2026051801, 18 Mei 2026.
const dataHijri = z.object({
  years: z.array(z.object({
    hijri_year: z.number().int(),
    gregorian_start_date: z.string(),
    month_lengths: z.array(z.union([z.literal(29), z.literal(30)])).length(12),
  })),
}).parse(kalenderHijri).years

const NAMA_BULAN_HIJRI = [
  'Muharam', 'Safar', 'Rabiul Awal', 'Rabiul Akhir',
  'Jumadal Ula', 'Jumadal Akhirah', 'Rajab', "Sya'ban",
  'Ramadhan', 'Syawal', "Dzulqa'dah", 'Dzulhijjah',
] as const

const tanggalHijriSchema = z.object({
  hari: z.number().int().min(1).max(30),
  bulan: z.number().int().min(1).max(12),
  namaBulan: z.string(),
  tahun: z.number().int(),
})

const tanggalJawaSchema = z.object({
  hari: z.string(),
  pasaran: z.enum(['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon']),
  tanggal: z.number().int().min(1).max(30),
  bulan: z.string(),
  tahun: z.number().int(),
  namaTahun: z.string(),
})

export type TanggalHijri = z.infer<typeof tanggalHijriSchema>
export type TanggalJawa = z.infer<typeof tanggalJawaSchema>

const SEHARI = 86_400_000

// primbon membulatkan selisih hari; jam bukan tengah malah bisa bergeser sehari.
function awalHari(tanggal: Date): Date {
  return new Date(tanggal.getFullYear(), tanggal.getMonth(), tanggal.getDate())
}

function hariKeUtc(tanggal: Date): number {
  return Date.UTC(tanggal.getFullYear(), tanggal.getMonth(), tanggal.getDate()) / SEHARI
}

export function keHijri(tanggal: Date): TanggalHijri | null {
  const hariKe = hariKeUtc(tanggal)
  for (const tahun of dataHijri) {
    const [tahunMasehi, bulanMasehi, hariMasehi] = tahun.gregorian_start_date.split('-').map(Number)
    let sisa = hariKe - Date.UTC(tahunMasehi, bulanMasehi - 1, hariMasehi) / SEHARI
    if (sisa < 0) break
    for (let bulan = 0; bulan < 12; bulan++) {
      const panjang = tahun.month_lengths[bulan]
      if (sisa < panjang) {
        return tanggalHijriSchema.parse({
          hari: sisa + 1,
          bulan: bulan + 1,
          namaBulan: NAMA_BULAN_HIJRI[bulan],
          tahun: tahun.hijri_year,
        })
      }
      sisa -= panjang
    }
  }
  return null
}

export function keJawa(tanggal: Date): TanggalJawa {
  const hariIni = awalHari(tanggal)
  const weton = primbon.weton(hariIni)
  const jawa = primbon.kalenderJawa(hariIni)
  return tanggalJawaSchema.parse({
    hari: weton.hari,
    pasaran: weton.pasaran,
    tanggal: jawa.tanggal,
    bulan: jawa.bulan,
    tahun: jawa.tahun,
    namaTahun: jawa.namaTahun,
  })
}

export function kePasaran(tanggal: Date): TanggalJawa['pasaran'] {
  return tanggalJawaSchema.shape.pasaran.parse(primbon.pasaran(awalHari(tanggal)))
}
