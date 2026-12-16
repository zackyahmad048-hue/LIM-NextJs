// modules/safari/domain/jurnal-safari.fields.ts
// Daftar field form jurnal. Dipakai form (client component) dan test
// kelengkapan: setiap field skema wajib punya input di sini.
export type JurnalFieldType = 'checkbox' | 'text' | 'textarea' | 'number'

export interface JurnalFieldDef {
  name: string
  label: string
  type: JurnalFieldType
  rows?: number
  min?: number
  /** Nama checkbox yang harus aktif agar field ini tampil. */
  dependsOn?: string
}

export interface JurnalSectionDef {
  title: string
  fields: JurnalFieldDef[]
}

export const JURNAL_SECTIONS: JurnalSectionDef[] = [
  {
    title: 'Kultum',
    fields: [
      { name: 'kultumDilaksanakan', label: 'Kultum dilaksanakan', type: 'checkbox' },
      { name: 'kultumIsi', label: 'Isi kultum', type: 'textarea', rows: 2, dependsOn: 'kultumDilaksanakan' },
      { name: 'kultumJumlahJamaah', label: 'Jumlah jamaah', type: 'number', min: 0, dependsOn: 'kultumDilaksanakan' },
      { name: 'kultumCatatan', label: 'Catatan', type: 'text', dependsOn: 'kultumDilaksanakan' },
    ],
  },
  {
    title: 'Muasyaroh',
    fields: [
      { name: 'muasyarohDilaksanakan', label: 'Muasyaroh dilaksanakan', type: 'checkbox' },
      { name: 'muasyarohCatatan', label: 'Catatan', type: 'textarea', rows: 2, dependsOn: 'muasyarohDilaksanakan' },
    ],
  },
  {
    title: 'Imam Sholat',
    fields: [
      { name: 'imamSubuh', label: 'Imam Subuh', type: 'checkbox' },
      { name: 'imamDzuhur', label: 'Imam Dzuhur', type: 'checkbox' },
      { name: 'imamAshar', label: 'Imam Ashar', type: 'checkbox' },
      { name: 'imamMaghrib', label: 'Imam Maghrib', type: 'checkbox' },
      { name: 'imamIsya', label: 'Imam Isya', type: 'checkbox' },
      { name: 'imamTarawihDilaksanakan', label: 'Imam Tarawih', type: 'checkbox' },
    ],
  },
  {
    title: 'Mengajar TPQ',
    fields: [
      { name: 'mengajarTpqDilaksanakan', label: 'Mengajar TPQ', type: 'checkbox' },
      { name: 'jumlahSantriTpq', label: 'Jumlah santri', type: 'number', min: 0, dependsOn: 'mengajarTpqDilaksanakan' },
      { name: 'pelajaranTpq', label: 'Pelajaran', type: 'textarea', rows: 2, dependsOn: 'mengajarTpqDilaksanakan' },
    ],
  },
  {
    title: 'Ngaji Kuping',
    fields: [
      { name: 'ngajiKupingDilaksanakan', label: 'Ngaji kuping', type: 'checkbox' },
      { name: 'ngajiKupingMateri', label: 'Materi', type: 'textarea', rows: 2, dependsOn: 'ngajiKupingDilaksanakan' },
    ],
  },
  {
    title: 'Kuliah Subuh',
    fields: [
      { name: 'kuliahSubuhDilaksanakan', label: 'Kuliah subuh', type: 'checkbox' },
      { name: 'kulsubIsi', label: 'Isi kuliah', type: 'textarea', rows: 2, dependsOn: 'kuliahSubuhDilaksanakan' },
      { name: 'kulsubJumlahJamaah', label: 'Jumlah jamaah', type: 'number', min: 0, dependsOn: 'kuliahSubuhDilaksanakan' },
      { name: 'kulsubCatatan', label: 'Catatan', type: 'text', dependsOn: 'kuliahSubuhDilaksanakan' },
    ],
  },
  {
    title: 'Ziarah Makam',
    fields: [
      { name: 'ziarahMakamDilaksanakan', label: 'Ziarah makam', type: 'checkbox' },
      { name: 'ziarahCatatan', label: 'Catatan', type: 'textarea', rows: 2, dependsOn: 'ziarahMakamDilaksanakan' },
    ],
  },
  {
    title: 'Bakti Sosial',
    fields: [
      { name: 'baktiSosialDilaksanakan', label: 'Bakti sosial', type: 'checkbox' },
      { name: 'baktiSosialCatatan', label: 'Catatan', type: 'textarea', rows: 2, dependsOn: 'baktiSosialDilaksanakan' },
    ],
  },
  {
    title: 'Lainnya',
    fields: [
      { name: 'kegiatanPositifLain', label: 'Kegiatan positif lain', type: 'textarea', rows: 2 },
      { name: 'adaKendala', label: 'Ada kendala', type: 'checkbox' },
      { name: 'kendalaCatatan', label: 'Kendala (bila ada)', type: 'textarea', rows: 2, dependsOn: 'adaKendala' },
      { name: 'catatanUmum', label: 'Catatan umum', type: 'textarea', rows: 2 },
    ],
  },
]

/** Field yang dirender terpisah di luar seksi (bukan input kegiatan). */
export const JURNAL_FIELD_KHUSUS = ['delegasiId', 'tanggal'] as const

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
