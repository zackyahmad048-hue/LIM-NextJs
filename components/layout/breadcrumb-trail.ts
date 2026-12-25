export interface BreadcrumbItem {
  label: string
  /** null = hanya pengelompokan, tidak punya halaman sendiri (tidak ditautkan). */
  href: string | null
}

const segmentLabels: Record<string, string> = {
  letters: 'Persuratan',
  new: 'Buat Baru',
  pengguna: 'Pengguna',
  matrix: 'Matrix Hak Akses',
  'wajib-khidmah': 'Wajib Khidmah',
  penugasan: 'Penugasan',
  laporan: 'Laporan',
  'cross-check': 'Cross-check',
  evaluasi: 'Evaluasi',
  jadwal: 'Jadwal Tahun Ajaran',
  permohonan: 'Permohonan Guru Bantu',
  riwayat: 'Riwayat Penugasan',
  absensi: 'Absensi Harian',
  rekap: 'Rekap Bulanan',
  safari: 'Safari Ramadan',
  titik: 'Titik Safari',
  delegasi: 'Delegasi & Panitia',
  'akun-panitia': 'Akun Panitia',
  basecamp: 'Basecamp',
  panitia: 'Panitia Safari Daerah',
  jurnal: 'Jurnal Harian',
  sidak: 'Sidak',
  laporan5: 'Laporan Safari',
  pesantren: 'Pesantren Ramadan',
  'sekolah-mitra': 'Sekolah Mitra',
  'bank-materi': 'Bank Materi',
  'umpan-balik': 'Umpan Balik',
  cms: 'CMS',
  artikel: 'Artikel',
  kategori: 'Kategori Artikel',
  dakwah: 'Dakwah Digital',
  konten: 'Konten Dakwah',
  event: 'Event dan Pendaftar',
  'daerah-binaan': 'Daerah Binaan',
  falak: 'Falak',
  konfigurasi: 'Jadwal Shalat',
  'ganti-sandi': 'Ganti Sandi',
  security: 'Keamanan',
  mfa: 'MFA',
}

// Segmen yang hanya pengelompok: tidak ada app/dashboard/<segmen>/page.tsx.
const groupOnlySegments = new Set(['wajib-khidmah', 'safari', 'pesantren', 'cms', 'dakwah', 'falak', 'security'])

const dashboardRoot: BreadcrumbItem = { label: 'Beranda', href: '/dashboard' }

// Segmen tak dikenal (mis. id dinamis seperti /letters/[id]) dianggap halaman detail.
export function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean)
  if (segments[0] !== 'dashboard') return []

  const items: BreadcrumbItem[] = [dashboardRoot]
  let href = '/dashboard'
  for (const segment of segments.slice(1)) {
    href = `${href}/${segment}`
    items.push({
      label: segmentLabels[segment] ?? 'Detail',
      href: groupOnlySegments.has(segment) ? null : href,
    })
  }
  return items
}
