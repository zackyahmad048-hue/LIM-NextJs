// modules/safari/domain/ramadan-validation.ts
// Validasi tanggal jurnal dalam rentang Ramadan (H-2 s.d. 23 Ramadan)
import { keHijri, type TanggalHijri } from '@/modules/falak/domain/kalender-tanggal'
import kalenderHijriRaw from '@/modules/falak/domain/data/hijri-calendar.json'

const kalenderHijri = kalenderHijriRaw as { years: Array<{ hijri_year: number; gregorian_start_date: string; month_lengths: number[] }> }

export interface RamadanRange {
  tahunHijri: number
  mulaiMasehi: Date  // 2 hari sebelum 1 Ramadan (29 Sya'ban)
  akhirMasehi: Date  // 23 Ramadan
}

/**
 * Validasi apakah tanggal jatuh di rentang Ramadan yang sah untuk jurnal safari
 * Rentang: 2 hari sebelum 1 Ramadan (29 Sya'ban) sampai 23 Ramadan
 */
export function validasiTanggalRamadan(tanggal: Date): { valid: boolean; hijri?: TanggalHijri; error?: string } {
  const hijri = keHijri(tanggal)
  if (!hijri) {
    return { valid: false, error: 'Tidak dapat mengonversi ke kalender Hijri' }
  }

  // Jurnal hanya boleh diisi H-2 Ramadan (29 Sya'ban) sampai 23 Ramadan
  // Bulan 8 = Sya'ban, Bulan 9 = Ramadhan
  if (hijri.bulan === 8 && hijri.hari >= 29) {
    // 29 atau 30 Sya'ban (H-2 dan H-1)
    return { valid: true, hijri }
  }
  if (hijri.bulan === 9 && hijri.hari >= 1 && hijri.hari <= 23) {
    // 1 sampai 23 Ramadhan
    return { valid: true, hijri }
  }

  return {
    valid: false,
    hijri,
    error: `Tanggal jurnal harus dalam rentang 29 Sya'ban s.d. 23 Ramadhan ${hijri.tahun} H (sekarang: ${hijri.hari} ${hijri.namaBulan} ${hijri.tahun} H)`,
  }
}

/**
 * Mendapatkan rentang tanggal Masehi untuk Ramadan tahun Hijri tertentu
 */
export function getRamadanRange(tahunHijri: number): RamadanRange | null {
  // Cari data tahun Hijri dari kalender
  const dataTahun = kalenderHijri.years.find((y) => y.hijri_year === tahunHijri)
  if (!dataTahun) return null

  // 1 Ramadhan = bulan 9, hari 1
  // H-2 = 29 Sya'ban (bulan 8, hari 29)
  const [y, m, d] = dataTahun.gregorian_start_date.split('-').map(Number)
  
  // Hitung 1 Ramadhan Masehi
  let sisa = 0
  for (let bulan = 0; bulan < 8; bulan++) { // sampai bulan 8 (Sya'ban)
    sisa += dataTahun.month_lengths[bulan]
  }
  const mulaiRamadan = new Date(Date.UTC(y, m - 1, d) + sisa * 86_400_000)
  
  // H-2 = 2 hari sebelum 1 Ramadhan
  const mulaiJurnal = new Date(mulaiRamadan.getTime() - 2 * 86_400_000)
  
  // 23 Ramadhan = 22 hari setelah 1 Ramadhan
  const akhirJurnal = new Date(mulaiRamadan.getTime() + 22 * 86_400_000)

  return {
    tahunHijri,
    mulaiMasehi: mulaiJurnal,
    akhirMasehi: akhirJurnal,
  }
}

/**
 * Rentang Ramadan terdekat dari tanggal acuan: yang memuat tanggal acuan, atau
 * jika tidak ada, yang jaraknya paling dekat. Dipakai roster dashboard jurnal
 * (kolom = tanggal jurnal yang sah).
 */
export function rentangRamadanTerdekat(referensi: Date = new Date()): RamadanRange | null {
  const hijri = keHijri(referensi)
  if (!hijri) return null
  const memuatAcuan = getRamadanRange(hijri.tahun)
  if (memuatAcuan && referensi >= memuatAcuan.mulaiMasehi && referensi <= memuatAcuan.akhirMasehi) {
    return memuatAcuan
  }
  let terdekat: RamadanRange | null = null
  let jarakTerdekat = Number.POSITIVE_INFINITY
  for (const tahun of kalenderHijri.years) {
    const range = getRamadanRange(tahun.hijri_year)
    if (!range) continue
    const jarak =
      referensi < range.mulaiMasehi
        ? range.mulaiMasehi.getTime() - referensi.getTime()
        : referensi > range.akhirMasehi
          ? referensi.getTime() - range.akhirMasehi.getTime()
          : 0
    if (jarak < jarakTerdekat) {
      jarakTerdekat = jarak
      terdekat = range
    }
  }
  return terdekat
}

/** Daftar tanggal jurnal yang sah dalam satu rentang Ramadan (urut naik). */
export function tanggalJurnalRamadan(range: Pick<RamadanRange, 'mulaiMasehi' | 'akhirMasehi'>): Date[] {
  const tanggal: Date[] = []
  const akhir = range.akhirMasehi.getTime()
  for (let t = range.mulaiMasehi.getTime(); t <= akhir; t += 86_400_000) {
    tanggal.push(new Date(t))
  }
  return tanggal
}

/**
 * Validasi cepak menggunakan rentang Masehi (untuk performa)
 */
export function validasiTanggalRamadanCepat(tanggal: Date): { valid: boolean; error?: string } {
  const hijri = keHijri(tanggal)
  if (!hijri) {
    return { valid: false, error: 'Tidak dapat mengonversi ke kalender Hijri' }
  }

  const range = getRamadanRange(hijri.tahun)
  if (!range) {
    return { valid: false, error: `Data kalender Hijri ${hijri.tahun} tidak tersedia` }
  }

  const tglOnly = new Date(tanggal.getFullYear(), tanggal.getMonth(), tanggal.getDate())
  if (tglOnly < range.mulaiMasehi || tglOnly > range.akhirMasehi) {
    return {
      valid: false,
      error: `Tanggal jurnal harus antara ${range.mulaiMasehi.toLocaleDateString('id-ID')} s.d. ${range.akhirMasehi.toLocaleDateString('id-ID')} (29 Sya'ban - 23 Ramadhan ${hijri.tahun} H)`,
    }
  }

  return { valid: true }
}