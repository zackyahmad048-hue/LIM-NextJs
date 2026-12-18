// modules/safari/presentation/format-nilai.ts
// Satu tempat menampilkan nilai isian jurnal dan laporan: tabel dan dialog
// membaca dari sini supaya tidak lagi mencetak nilai mentah (12345 tanpa
// pemisah, [object Object], atau "true").
import type { JurnalFieldDef } from '@/modules/safari/domain/jurnal-safari.fields'

const angka = new Intl.NumberFormat('id-ID')

const waktu = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
})

/**
 * Nilai isian jadi teks terbaca: Ya/Tidak untuk boolean, pemisah ribuan id-ID
 * untuk angka, tanggal id-ID untuk Date, daftar "a, b" untuk array, "kunci: nilai"
 * untuk objek, dan tanda hubung untuk yang kosong.
 *
 * Kosong sengaja jadi satu tanda, bukan string kosong: sel yang kosong di
 * tampilan tabel terbaca sebagai "tidak ada jawaban", bukan sebagai baris rusak.
 */
export function formatNilai(nilai: unknown): string {
  if (nilai === null || nilai === undefined || nilai === '') return '—'
  if (typeof nilai === 'boolean') return nilai ? 'Ya' : 'Tidak'
  if (typeof nilai === 'number') return Number.isFinite(nilai) ? angka.format(nilai) : '—'
  if (nilai instanceof Date) return Number.isNaN(nilai.getTime()) ? '—' : waktu.format(nilai)
  if (Array.isArray(nilai)) return nilai.length > 0 ? nilai.map(formatNilai).join(', ') : '—'
  if (typeof nilai === 'object') {
    const pasangan = Object.entries(nilai).map(([kunci, isi]) => `${kunci}: ${formatNilai(isi)}`)
    return pasangan.length > 0 ? pasangan.join(', ') : '—'
  }
  return String(nilai)
}

/**
 * Nilai satu field jurnal. Checkbox dibaca dari tipe field, bukan dari nilainya:
 * kolom yang belum terisi (null/undefined) harus terbaca "Tidak", bukan kosong.
 */
export function formatNilaiJurnal(row: Record<string, unknown>, field: JurnalFieldDef): string {
  return field.type === 'checkbox' ? formatNilai(row[field.name] === true) : formatNilai(row[field.name])
}