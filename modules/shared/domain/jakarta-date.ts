// Tanggal kalender Asia/Jakarta (WIB, UTC+7, tanpa DST).
// Dipakai agar "hari ini" tidak bergeser mengikuti zona waktu server.

const TZ = 'Asia/Jakarta'
const DAY_MS = 24 * 60 * 60 * 1000
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000

const dateKeyFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Kunci tanggal kalender WIB: "YYYY-MM-DD". */
export function jakartaDateKey(date: Date): string {
  // en-CA memberi format YYYY-MM-DD.
  return dateKeyFmt.format(date)
}

export type JakartaDateParts = { year: number; month: number; day: number }

/** Komponen tanggal kalender WIB (month 1-12). */
export function getJakartaDateParts(date: Date): JakartaDateParts {
  const [year, month, day] = jakartaDateKey(date).split('-').map(Number)
  return { year, month, day }
}

/**
 * Date lokal yang komponen lokalnya = tanggal kalender WIB.
 * Aman untuk keHijri/keJawa yang membaca getFullYear/getMonth/getDate lokal.
 */
export function toJakartaCalendarDate(date: Date): Date {
  const { year, month, day } = getJakartaDateParts(date)
  return new Date(year, month - 1, day)
}

/** UTC midnight untuk kunci tanggal kalender WIB (penyimpanan date-only, mis. JadwalShalat.tanggal). */
export function utcMidnightForJakartaDateKey(key: string): Date {
  return new Date(`${key}T00:00:00.000Z`)
}

/** Awal hari kalender WIB sebagai timestamp UTC nyata (00:00:00 WIB). */
export function startOfJakartaDayUtc(date: Date): Date {
  return new Date(utcMidnightForJakartaDateKey(jakartaDateKey(date)).getTime() - WIB_OFFSET_MS)
}

/** Awal hari besok WIB (batas atas eksklusif). */
export function startOfNextJakartaDayUtc(date: Date): Date {
  return new Date(startOfJakartaDayUtc(date).getTime() + DAY_MS)
}

/** Geser kunci tanggal kalender WIB sebanyak n hari (n bisa negatif). */
export function shiftJakartaDateKey(key: string, days: number): string {
  const d = utcMidnightForJakartaDateKey(key)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** Daftar n kunci tanggal kalender WIB berurutan mundur dari hari WIB `date` (termasuk hari ini). */
export function jakartaDateKeysBackward(date: Date, count: number): string[] {
  const today = jakartaDateKey(date)
  const keys: string[] = []
  for (let i = 0; i < count; i++) {
    keys.push(shiftJakartaDateKey(today, -i))
  }
  return keys
}

export type JakartaIsoWeek = { minggu: number; tahun: number }

/**
 * Minggu ISO-8601 (Senin–Minggu) dari tanggal kalender WIB.
 * Tahun yang dikembalikan adalah tahun ISO (bisa berbeda di pergantian tahun).
 */
export function getJakartaIsoWeek(date: Date): JakartaIsoWeek {
  const { year, month, day } = getJakartaDateParts(date)
  // Pakai UTC midnight agar perhitungan hari/minggu tidak dipengaruhi zona waktu server.
  const d = new Date(Date.UTC(year, month - 1, day))
  // Geser ke Kamis minggu ini (ISO: minggu milik tahun dari Kamis-nya).
  const dayOfWeek = d.getUTCDay() || 7 // Senin=1..Minggu=7
  d.setUTCDate(d.getUTCDate() + 4 - dayOfWeek)
  const isoYear = d.getUTCFullYear()
  const yearStart = new Date(Date.UTC(isoYear, 0, 1))
  const minggu = Math.ceil(((d.getTime() - yearStart.getTime()) / DAY_MS + 1) / 7)
  return { minggu, tahun: isoYear }
}
