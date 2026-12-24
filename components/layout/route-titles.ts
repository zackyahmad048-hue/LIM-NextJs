import type { NavGroup, NavItem } from '@/components/layout/nav-config'

export const BERANDA_LABEL = 'Beranda'

// Satu sumber judul rute: dipakai metadata <title>, top bar mobile, dan breadcrumb.
export const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': BERANDA_LABEL,
  '/dashboard/cms/artikel': 'Artikel',
  '/dashboard/cms/kategori': 'Kategori Artikel',
  '/dashboard/daerah-binaan': 'Daerah Binaan',
  '/dashboard/daerah-binaan/laporan': 'Laporan Bulanan',
  '/dashboard/dakwah/event': 'Event dan Pendaftar',
  '/dashboard/dakwah/konten': 'Konten Dakwah',
  '/dashboard/falak/konfigurasi': 'Jadwal Shalat',
  '/dashboard/ganti-sandi': 'Ganti Sandi',
  '/dashboard/letters': 'Persuratan',
  '/dashboard/letters/new': 'Buat Surat',
  '/dashboard/letters/[id]': 'Detail Surat',
  '/dashboard/matrix': 'Matrix Hak Akses',
  '/dashboard/pengguna': 'Pengguna',
  '/dashboard/periode': 'Periode Khidmat',
  '/dashboard/pesantren/bank-materi': 'Bank Materi',
  '/dashboard/pesantren/laporan': 'Laporan Harian Pengajar',
  '/dashboard/pesantren/penugasan': 'Penugasan Pengajar',
  '/dashboard/pesantren/sekolah-mitra': 'Sekolah Mitra',
  '/dashboard/pesantren/umpan-balik': 'Umpan Balik',
  '/dashboard/safari': 'Safari Ramadan',
  '/dashboard/safari/akun-panitia': 'Akun Panitia',
  '/dashboard/safari/basecamp': 'Basecamp',
  '/dashboard/safari/delegasi': 'Delegasi & Panitia',
  '/dashboard/safari/jurnal': 'Jurnal Harian',
  '/dashboard/safari/laporan': 'Laporan Safari',
  '/dashboard/safari/panitia': 'Panitia Safari Daerah',
  '/dashboard/safari/sidak': 'Sidak',
  '/dashboard/unit': 'Unit Organisasi',
  '/dashboard/wajib-khidmah/cross-check': 'Cross-check',
  '/dashboard/wajib-khidmah/evaluasi': 'Evaluasi Kasus',
  '/dashboard/wajib-khidmah/jadwal': 'Jadwal Tahun Ajaran',
  '/dashboard/wajib-khidmah/laporan': 'Laporan Mingguan',
  '/dashboard/wajib-khidmah/laporan/absensi/[id]': 'Absensi Harian',
  '/dashboard/wajib-khidmah/laporan/rekap/[id]': 'Rekap Bulanan',
  '/dashboard/wajib-khidmah/penugasan': 'Penugasan',
  '/dashboard/wajib-khidmah/permohonan': 'Permohonan Guru Bantu',
  '/dashboard/wajib-khidmah/riwayat': 'Riwayat Penugasan',
}

export function judulRute(pathname: string, groups: NavGroup[] = [], accountGroups: NavGroup[] = []): string {
  if (ROUTE_TITLES[pathname]) return ROUTE_TITLES[pathname]

  const kunjungi = (item: NavItem) => {
    const aktif = item.exact
      ? pathname === item.match
      : pathname === item.match || pathname.startsWith(`${item.match}/`)
    if (aktif && item.match.length > panjang) {
      judul = item.label
      panjang = item.match.length
    }
    item.children?.forEach(kunjungi)
  }
  let judul: string | null = null
  let panjang = -1
  for (const group of [...groups, ...accountGroups]) {
    for (const item of group.items) kunjungi(item)
  }
  if (judul) return judul

  // Rute dinamis (mis. /letters/clx...) mengikuti induk terpanjang yang dikenal.
  const cocok = Object.keys(ROUTE_TITLES)
    .filter((path) => path !== '/dashboard' && pathname.startsWith(`${path}/`))
    .sort((a, b) => b.length - a.length)[0]
  return cocok ? ROUTE_TITLES[cocok] : BERANDA_LABEL
}
