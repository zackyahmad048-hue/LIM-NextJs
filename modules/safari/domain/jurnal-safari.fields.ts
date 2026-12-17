// modules/safari/domain/jurnal-safari.fields.ts
// Daftar field form jurnal (rancangan Owner 17 Des 2026). Dipakai form (client
// component) dan test kelengkapan: setiap field skema wajib punya input di sini.
// Kolom DB yang tidak ada di rancangan (jumlah jamaah, catatan kultum/kuliah
// subuh) sengaja tidak tampil di form; kolomnya di DB dibiarkan.
export type JurnalFieldType = 'checkbox' | 'text' | 'textarea' | 'number'

export interface JurnalFieldDef {
  name: string
  label: string
  type: JurnalFieldType
  rows?: number
  min?: number
  /** Nama checkbox yang harus aktif agar field ini tampil. */
  dependsOn?: string
  /** Wajib diisi (selalu, atau hanya bila checkbox dependsOn aktif). */
  required?: boolean
}

export interface JurnalSectionDef {
  title: string
  fields: JurnalFieldDef[]
}

export const JURNAL_SECTIONS: JurnalSectionDef[] = [
  {
    title: 'Kegiatan Prioritas',
    fields: [
      { name: 'kultumDilaksanakan', label: 'Kultum dilaksanakan', type: 'checkbox' },
      { name: 'kultumIsi', label: 'Materi kultum', type: 'textarea', rows: 2, dependsOn: 'kultumDilaksanakan', required: true },
      { name: 'muasyarohDilaksanakan', label: 'Muasyaroh dilaksanakan', type: 'checkbox' },
      {
        name: 'muasyarohCatatan',
        label: 'Ke siapa / anjangsana ke rumah siapa',
        type: 'textarea',
        rows: 2,
        dependsOn: 'muasyarohDilaksanakan',
        required: true,
      },
    ],
  },
  {
    title: 'Penunjang',
    fields: [
      { name: 'imamSubuh', label: 'Imam Subuh', type: 'checkbox' },
      { name: 'imamDzuhur', label: 'Imam Dzuhur', type: 'checkbox' },
      { name: 'imamAshar', label: 'Imam Ashar', type: 'checkbox' },
      { name: 'imamMaghrib', label: 'Imam Maghrib', type: 'checkbox' },
      { name: 'imamIsya', label: 'Imam Isya', type: 'checkbox' },
      { name: 'imamTarawihDilaksanakan', label: 'Imam Tarawih', type: 'checkbox' },
      { name: 'mengajarTpqDilaksanakan', label: 'Mengajar TPQ', type: 'checkbox' },
      { name: 'pelajaranTpq', label: 'Materi TPQ', type: 'textarea', rows: 2, dependsOn: 'mengajarTpqDilaksanakan', required: true },
      { name: 'jumlahSantriTpq', label: 'Jumlah santri', type: 'number', min: 0, dependsOn: 'mengajarTpqDilaksanakan', required: true },
      { name: 'ngajiKupingDilaksanakan', label: 'Ngaji kuping', type: 'checkbox' },
      {
        name: 'ngajiKupingMateri',
        label: 'Materi ngaji kuping',
        type: 'textarea',
        rows: 2,
        dependsOn: 'ngajiKupingDilaksanakan',
        required: true,
      },
      { name: 'kuliahSubuhDilaksanakan', label: 'Kuliah subuh', type: 'checkbox' },
      { name: 'kulsubIsi', label: 'Materi kuliah subuh', type: 'textarea', rows: 2, dependsOn: 'kuliahSubuhDilaksanakan', required: true },
      { name: 'ziarahMakamDilaksanakan', label: 'Ziarah makam', type: 'checkbox' },
      {
        name: 'ziarahCatatan',
        label: 'Ke makam siapa dan kapan',
        type: 'textarea',
        rows: 2,
        dependsOn: 'ziarahMakamDilaksanakan',
      },
      { name: 'baktiSosialDilaksanakan', label: 'Bakti sosial', type: 'checkbox' },
      {
        name: 'baktiSosialCatatan',
        label: 'Bentuk bakti sosial',
        type: 'textarea',
        rows: 2,
        dependsOn: 'baktiSosialDilaksanakan',
      },
      { name: 'kegiatanPositifLain', label: 'Kegiatan positif lain', type: 'textarea', rows: 2 },
    ],
  },
  {
    title: 'Lain-lain',
    fields: [
      { name: 'kendalaCatatan', label: 'Kendala', type: 'textarea', rows: 2, required: true },
      { name: 'catatanUmum', label: 'Catatan', type: 'textarea', rows: 2, required: true },
    ],
  },
]

/** Field yang dirender terpisah di luar seksi (bukan input kegiatan). */
export const JURNAL_FIELD_KHUSUS = ['delegasiId', 'tanggal'] as const

/**
 * Nilai field jurnal untuk tabel/detail: checkbox jadi Ya/Tidak, teks kosong
 * jadi tanda hubung.
 */
export function nilaiJurnalField(row: Record<string, unknown>, field: JurnalFieldDef): string {
  const value = row[field.name]
  if (field.type === 'checkbox') return value === true ? 'Ya' : 'Tidak'
  if (value === null || value === undefined || value === '') return '—'
  return String(value)
}

/**
 * Field turunan tiap kegiatan: isi field wajib kosong bila kegiatannya tidak
 * dilaksanakan. Dipakai use case perbaiki agar melepas centang juga mengosongkan
 * isinya. Diturunkan dari `dependsOn` supaya form dan aturan ini tidak diverge.
 */
export const DEPENDEN_JURNAL: Record<string, string[]> = {}
for (const section of JURNAL_SECTIONS) {
  for (const field of section.fields) {
    if (!field.dependsOn) continue
    const list = DEPENDEN_JURNAL[field.dependsOn] ?? []
    list.push(field.name)
    DEPENDEN_JURNAL[field.dependsOn] = list
  }
}
