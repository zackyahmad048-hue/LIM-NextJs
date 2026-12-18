import { canAccessModule } from '@/modules/authentication/domain/permissions'
import type { Role } from '@/generated/client'
export { Role }
import type { DashboardBadgeCounts } from '@/modules/shared/application/shared-types'
export type { DashboardBadgeCounts as BadgeCounts }

// Kunci ikon berupa string agar hasil resolve bisa dilewatkan dari Server ke Client Component.
// Pemetaan kunci → komponen ikon ada di sidebar-nav.tsx.
export type NavIconKey =
  | 'overview'
  | 'letters'
  | 'wajib-khidmah'
  | 'safari'
  | 'pesantren'
  | 'daerah-binaan'
  | 'cms'
  | 'dakwah'
  | 'falak'
  | 'security'
  | 'users'
  | 'unit'
  | 'periode'
  | 'pengguna'
  | 'matrix'

interface NavItemDefinition {
  href?: string
  label: string
  icon?: NavIconKey
  /** Prefix rute untuk menandai item aktif. Default: sama dengan href. */
  match?: string
  /** Aktif hanya bila pathname persis sama (mis. Ringkasan). */
  exact?: boolean
  /** Kunci modul pada canAccessModule. Tanpa module = tampil untuk semua role. */
  module?: string
  /** Allowlist role eksplisit (diperiksa sebelum module). */
  roles?: Role[]
  /** Badge key for displaying real counts. Count looked up from badgeCounts map. */
  badge?: string
  /** Optional nested children items. Resolved and filtered by permission. */
  children?: NavItemDefinition[]
}

interface NavGroupDefinition {
  label: string
  items: NavItemDefinition[]
}

export interface NavItem {
  href: string
  label: string
  icon: NavIconKey | null
  match: string
  exact: boolean
  /** Optional badge key for displaying counts (e.g., 'taskQueue', 'persuratan', 'safari', 'dakwah'). */
  badge?: number | string
  /** Optional nested children items. Resolved and filtered by permission. */
  children?: NavItem[]
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

// Single source of truth menu dashboard. Hanya rute yang sudah ada di app/dashboard.
const navDefinition: NavGroupDefinition[] = [
  {
    label: 'Utama',
    items: [
      { href: '/dashboard', label: 'Ringkasan', icon: 'overview', exact: true, badge: 'taskQueue' },
    ],
  },
  {
    label: 'Administrasi',
    items: [
      { href: '/dashboard/letters', label: 'Persuratan', icon: 'letters', module: 'persuratan', badge: 'letters' },
    ],
  },
  {
    label: 'Program',
    items: [
      {
        label: 'Wajib Khidmah',
        icon: 'wajib-khidmah',
        module: 'wajib-khidmah',
        children: [
          { href: '/dashboard/wajib-khidmah/penugasan', label: 'Penugasan', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/penugasan', module: 'wajib-khidmah' },
          { href: '/dashboard/wajib-khidmah/laporan', label: 'Laporan mingguan', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/laporan', module: 'wajib-khidmah' },
          { href: '/dashboard/wajib-khidmah/cross-check', label: 'Cross-check', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/cross-check', module: 'wajib-khidmah' },
          { href: '/dashboard/wajib-khidmah/evaluasi', label: 'Evaluasi', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/evaluasi', module: 'wajib-khidmah' },
          { href: '/dashboard/wajib-khidmah/jadwal', label: 'Jadwal tahun ajaran', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/jadwal', module: 'wajib-khidmah' },
          { href: '/dashboard/wajib-khidmah/permohonan', label: 'Permohonan guru bantu', icon: 'wajib-khidmah', match: '/dashboard/wajib-khidmah/permohonan', module: 'wajib-khidmah' },
        ],
      },
      {
        label: 'Safari Ramadan',
        icon: 'safari',
        module: 'safari',
        badge: 'safari',
        // Maksimal 4 menu per peran (rancangan 06.UIUX-SAFARI.md bagian 3). Panitia,
        // Akun panitia, Basecamp, dan Sidak jadi tab di dalam hub Delegasi & Panitia.
        children: [
          {
            href: '/dashboard/safari',
            label: 'Ringkasan',
            icon: 'safari',
            match: '/dashboard/safari',
            exact: true,
            module: 'safari',
            // Untuk DELEGASI berandanya Jurnal, jadi Ringkasan tidak ditampilkan.
            roles: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'],
          },
          { href: '/dashboard/safari/jurnal', label: 'Jurnal', icon: 'safari', match: '/dashboard/safari/jurnal', module: 'safari' },
          {
            href: '/dashboard/safari/laporan',
            label: 'Laporan',
            icon: 'safari',
            match: '/dashboard/safari/laporan',
            // ADR-019 memberi delegasi hak baca laporan panitianya (baca saja),
            // jadi menunya ditampilkan; isi halaman tetap menjaga hak akses.
            roles: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH'],
          },
          {
            href: '/dashboard/safari/delegasi',
            label: 'Delegasi & Panitia',
            icon: 'safari',
            match: '/dashboard/safari/delegasi',
            module: 'safari',
            roles: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'],
          },
          {
            href: '/dashboard/safari/delegasi',
            label: 'Data saya',
            icon: 'safari',
            match: '/dashboard/safari/delegasi',
            module: 'safari',
            roles: ['DELEGASI_SAFARI_DAERAH'],
          },
        ],
      },
      {
        label: 'Pesantren Ramadan',
        icon: 'pesantren',
        module: 'pesantren-ramadan',
        children: [
          { href: '/dashboard/pesantren/sekolah-mitra', label: 'Sekolah mitra', icon: 'pesantren', match: '/dashboard/pesantren/sekolah-mitra', module: 'pesantren-ramadan' },
          { href: '/dashboard/pesantren/bank-materi', label: 'Bank materi', icon: 'pesantren', match: '/dashboard/pesantren/bank-materi', module: 'pesantren-ramadan' },
          { href: '/dashboard/pesantren/laporan', label: 'Laporan harian', icon: 'pesantren', match: '/dashboard/pesantren/laporan', module: 'pesantren-ramadan' },
          { href: '/dashboard/pesantren/penugasan', label: 'Penugasan', icon: 'pesantren', match: '/dashboard/pesantren/penugasan', module: 'pesantren-ramadan' },
          { href: '/dashboard/pesantren/umpan-balik', label: 'Umpan balik', icon: 'pesantren', match: '/dashboard/pesantren/umpan-balik', module: 'pesantren-ramadan' },
        ],
      },
      {
        label: 'Dakwah Digital',
        icon: 'dakwah',
        module: 'dakwah-digital',
        badge: 'dakwah',
        children: [
          { href: '/dashboard/dakwah/konten', label: 'Konten', icon: 'dakwah', match: '/dashboard/dakwah/konten', module: 'dakwah-digital' },
          { href: '/dashboard/dakwah/event', label: 'Event dan pendaftar', icon: 'dakwah', match: '/dashboard/dakwah/event', module: 'dakwah-digital' },
        ],
      },
      {
        label: 'Daerah Binaan',
        icon: 'daerah-binaan',
        module: 'daerah-binaan',
        children: [
          { href: '/dashboard/daerah-binaan', label: 'Ringkasan wilayah', icon: 'daerah-binaan', match: '/dashboard/daerah-binaan', exact: true, module: 'daerah-binaan' },
          { href: '/dashboard/daerah-binaan/laporan', label: 'Laporan bulanan', icon: 'daerah-binaan', match: '/dashboard/daerah-binaan/laporan', module: 'daerah-binaan' },
        ],
      },
    ],
  },
  {
    label: 'Konten',
    items: [
      {
        label: 'CMS',
        icon: 'cms',
        module: 'cms',
        children: [
          { href: '/dashboard/cms/artikel', label: 'Artikel', icon: 'cms', match: '/dashboard/cms/artikel', module: 'cms' },
          { href: '/dashboard/cms/kategori', label: 'Kategori', icon: 'cms', match: '/dashboard/cms/kategori', module: 'cms' },
        ],
      },
      { href: '/dashboard/falak/konfigurasi', label: 'Falak', icon: 'falak', match: '/dashboard/falak', module: 'falak' },
    ],
  },
  {
    label: 'Pengaturan',
    items: [
      { href: '/dashboard/pengguna', label: 'Pengguna', icon: 'users', match: '/dashboard/pengguna', module: 'pengguna' },
      { href: '/dashboard/matrix', label: 'Matrix Hak Akses', icon: 'matrix', match: '/dashboard/matrix', module: 'pengguna' },
      { href: '/dashboard/unit', label: 'Unit Organisasi', icon: 'unit', match: '/dashboard/unit', module: 'kepengurusan', roles: ['OWNER'] },
      { href: '/dashboard/periode', label: 'Periode Khidmat', icon: 'periode', match: '/dashboard/periode', module: 'kepengurusan', roles: ['OWNER'] },
    ],
  },
  {
    label: 'Kepengurusan',
    items: [
      { href: '/dashboard/unit', label: 'Unit Organisasi', icon: 'unit', match: '/dashboard/unit', module: 'kepengurusan', roles: ['ADMIN_SEKRETARIAT', 'PW', 'PC', 'PAC'] },
      { href: '/dashboard/periode', label: 'Periode Khidmat', icon: 'periode', match: '/dashboard/periode', module: 'kepengurusan', roles: ['ADMIN_SEKRETARIAT', 'PW', 'PC', 'PAC'] },
    ],
  },
]

const securityDefinition: NavGroupDefinition = {
  label: 'Akun',
  // Halaman Keamanan (MFA) sudah dihapus; grup kosong tidak ditampilkan oleh resolveGroups.
  items: [],
}

function resolveItem(item: NavItemDefinition, role: Role, badgeCounts?: DashboardBadgeCounts): NavItem | null {
  const countKey = item.badge
  const rawCount = countKey ? badgeCounts?.[countKey] : undefined
  const count = typeof rawCount === 'number' && rawCount > 0 ? rawCount : undefined

  if (item.children) {
    const resolvedChildren = item.children
      .map((child) => resolveItem(child, role, badgeCounts))
      .filter((child): child is NavItem => child !== null)

    const parentAllowed = (!item.roles || item.roles.includes(role)) && (!item.module || canAccessModule(role, item.module))
    if (resolvedChildren.length === 0 && !parentAllowed) return null

    if (resolvedChildren.length > 0) {
      return {
        href: item.href ?? resolvedChildren[0].href,
        label: item.label,
        icon: item.icon ?? resolvedChildren[0].icon,
        match: item.match ?? item.href ?? resolvedChildren[0].match,
        exact: item.exact ?? false,
        badge: count,
        children: resolvedChildren,
      }
    }
    // Semua anak tersembunyi, tetapi induknya diizinkan → tampil sebagai item mandiri.
  }

  if (item.roles && !item.roles.includes(role)) return null
  if (item.module && !canAccessModule(role, item.module)) return null
  if (!item.href) return null

  return {
    href: item.href,
    label: item.label,
    icon: item.icon ?? 'overview',
    match: item.match ?? item.href,
    exact: item.exact ?? false,
    badge: count,
  }
}

function resolveGroups(
  definition: NavGroupDefinition[],
  role: Role,
  badgeCounts?: DashboardBadgeCounts,
): NavGroup[] {
  return definition
    .map((group): NavGroup | null => {
      const resolvedItems = group.items
        .map((item) => resolveItem(item, role, badgeCounts))
        .filter((item): item is NavItem => item !== null)

      // Grup tanpa item yang boleh diakses tidak ditampilkan.
      if (resolvedItems.length === 0) return null
      return {
        label: group.label,
        items: resolvedItems,
      }
    })
    .filter((group): group is NavGroup => group !== null)
}

// Menu dibangun dari izin role (canAccessModule). Menyembunyikan menu bukan pengamanan.
// Server Action dan proxy.ts tetap memeriksa akses.
export function getNavGroups(role: Role, badgeCounts?: DashboardBadgeCounts): NavGroup[] {
  return resolveGroups(navDefinition, role, badgeCounts)
}

export function getAccountNavGroups(role: Role): NavGroup[] {
  return resolveGroups([securityDefinition], role)
}

// Grup konfigurasi keamanan — saat ini kosong (MFA dihapus). Dipertahankan agar
// tidak perlu mengubah pemanggil bila fitur keamanan lain ditambahkan nanti.
export function getSecurityGroups(role: Role): NavGroup[] {
  return resolveGroups([securityDefinition], role)
}

// OWNER → "Owner", ADMIN_SEKRETARIAT → "Admin Sekretariat", PW → "PW".
export function formatRoleLabel(role: Role): string {
  return role
    .split('_')
    .map((word) => (word.length <= 2 ? word : word.charAt(0) + word.slice(1).toLowerCase()))
    .join(' ')
}
