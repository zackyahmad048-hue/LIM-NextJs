/**
 * Tab di halaman `/dashboard/safari/jurnal` (rancangan 06.UIUX-SAFARI.md bagian 3.2).
 *
 * - `isi`: form jurnal (buat, perbaiki, atau lihat satu jurnal).
 * - `senarai`: daftar isian + filter + daftar yang belum mengisi hari ini.
 * - `roster`: roster pengisian per tanggal.
 */
export const TAB_JURNAL = ['isi', 'senarai', 'roster'] as const

export type TabJurnal = (typeof TAB_JURNAL)[number]

const LABEL: Record<TabJurnal, string> = {
  isi: 'Isi',
  senarai: 'Semua jurnal',
  roster: 'Roster',
}

/**
 * Untuk delegasi tab `senarai` adalah riwayat mereka sendiri; RLS sudah membatasi
 * baris, jadi labelnya disesuaikan supaya tidak menjanjikan "semua".
 */
export function labelTabJurnal(tab: TabJurnal, isDelegasi: boolean): string {
  return tab === 'senarai' && isDelegasi ? 'Riwayat saya' : LABEL[tab]
}

/** Beranda delegasi adalah form isi; selain delegasi adalah daftar isian. */
export function tabJurnalDefault(isDelegasi: boolean): TabJurnal {
  return isDelegasi ? 'isi' : 'senarai'
}

/**
 * Tab aktif. `?tab=` yang tidak dikenal jatuh ke tab bawaan, bukan error.
 * `paksa` dipakai saat `?edit=` atau `?jurnal=` dibuka: isinya hidup di tab `isi`.
 */
export function parseTabJurnal(
  nilai: unknown,
  isDelegasi: boolean,
  paksa?: TabJurnal,
): TabJurnal {
  if (paksa) return paksa
  const bawaan = tabJurnalDefault(isDelegasi)
  return typeof nilai === 'string' && (TAB_JURNAL as readonly string[]).includes(nilai)
    ? (nilai as TabJurnal)
    : bawaan
}
