// modules/safari/presentation/actions/parse-jurnal-fields.ts
// Pemetaan FormData ke nilai field jurnal. Dipakai create dan fix supaya tidak
// lagi dua daftar field yang bisa berbeda (D18: field ya/tidak yang belum
// dijawab harus tetap `undefined`, bukan dipetakan diam-diam ke `false`).
import { JURNAL_SECTIONS } from '@/modules/safari/domain/jurnal-safari.fields'

const semuaField = JURNAL_SECTIONS.flatMap((section) => section.fields)

/** Nama field ya/tidak jurnal, diturunkan dari definisi field form. */
export const FIELD_YA_TIDAK: readonly string[] = semuaField
  .filter((field) => field.type === 'checkbox')
  .map((field) => field.name)

/** Nama field angka jurnal, diturunkan dari definisi field form. */
export const FIELD_ANGKA: readonly string[] = semuaField
  .filter((field) => field.type === 'number')
  .map((field) => field.name)

/**
 * Nilai field non-teks dari FormData. Yang tidak terkirim sama sekali menjadi
 * `undefined`: skema kirim menolaknya dengan error di field itu, skema perbaiki
 * memakainya sebagai "tidak diubah".
 */
export function parseJurnalFields(raw: Record<string, FormDataEntryValue>): Record<string, unknown> {
  const nilai: Record<string, unknown> = {}
  for (const nama of FIELD_YA_TIDAK) {
    const isi = raw[nama]
    nilai[nama] = isi === 'true' || isi === 'on' ? true : isi === 'false' ? false : undefined
  }
  for (const nama of FIELD_ANGKA) {
    const isi = raw[nama]
    nilai[nama] = isi === undefined || isi === '' ? undefined : Number(isi)
  }
  return nilai
}