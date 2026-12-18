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
  | 'jabatan'
  | 'penugasan'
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
        module: 'wajib-khidmah',
        children: [
          {
            href: '/dashboard/wajib-khidmah/penugasan',
            label: 'Penugasan',
            icon: 'wajib-khidmah',
            match: '/dashboard/wajib-khidmah',
            module: 'wajib-khidmah',
          },
          {
            href: '/dashboard/wajib-khidmah/laporan',
            label: 'Laporan mingguan',
            icon: 'wajib-khidmah',
            match: '/dashboard/wajib-khidmah/laporan',
            module: 'wajib-khidmah',
          },
          {
            href: '/dashboard/wajib-khidmah/cross-check',
            label: 'Cross-check',
            icon: 'wajib-khidmah',
            match: '/dashboard/wajib-khidmah/cross-check',
            module: 'wajib-khidmah',
          },
          {
            href: '/dashboard/wajib-khidmah/evaluasi',
            label: 'Evaluasi',
            icon: 'wajib-khidmah',
            match: '/dashboard/wajib-khidmah/evaluasi',
            module: 'wajib-khidmah',
          },
          {
            href: '/dashboard/wajib-khidmah/jadwal',
            label: 'Jadwal tahun ajaran',
            icon: 'wajib-khidmah',
            match: '/dashboard/wajib-khidmah/jadwal',
            module: 'wajib-khidmah',
          },
        ],
      },
      {
        href: '/dashboard/safari',
        label: 'Safari Ramadan',
        icon: 'safari',
        match: '/dashboard/safari',
        module: 'safari',
        badge: 'safari',
      },
      {
        // Tanpa `module`: daftar canAccessModule('safari') lebih sempit dari
        // otorisasi halaman panitia (ADMIN_SEKRETARIAT pengelola di matriks
        // authorization, tetapi tidak ada di daftar modul lama).
        href: '/dashboard/safari/panitia',
        label: 'Panitia Safari Daerah',
        icon: 'safari',
        match: '/dashboard/safari/panitia',
        roles: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'],
      },
      {
        href: '/dashboard/safari/laporan',
        label: 'Laporan Safari',
        icon: 'safari',
        match: '/dashboard/safari/laporan',
        roles: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'],
      },
      {
        href: '/dashboard/safari/akun-panitia',
        label: 'Akun Panitia Safari',
        icon: 'safari',
        match: '/dashboard/safari/akun-panitia',
        roles: ['OWNER', 'ADMIN_SEKRETARIAT'],
      },
      {
        href: '/dashboard/pesantren/sekolah-mitra',
        label: 'Pesantren Ramadan',
        icon: 'pesantren',
        match: '/dashboard/pesantren',
        module: 'pesantren-ramadan',
      },
      {
        href: '/dashboard/dakwah/konten',
        label: 'Dakwah Digital',
        icon: 'dakwah',
        match: '/dashboard/dakwah',
        module: 'dakwah-digital',
        badge: 'dakwah',
      },
      {
        href: '/dashboard/daerah-binaan',
        label: 'Daerah Binaan',
        icon: 'daerah-binaan',
        module: 'daerah-binaan',
      },
    ],
  },
  {
    label: 'Management',
    items: [
      { href: '/dashboard/matrix', label: 'Matrix Hak Akses', icon: 'matrix', match: '/dashboard/matrix', module: 'pengguna' },
      { href: '/dashboard/fresh/akun', label: 'Akun Safari', icon: 'pengguna', match: '/dashboard/fresh/akun', module: 'pengguna' },
      { href: '/dashboard/cms/artikel', label: 'CMS', icon: 'cms', match: '/dashboard/cms', module: 'cms' },
      { href: '/dashboard/falak/konfigurasi', label: 'Falak', icon: 'falak', match: '/dashboard/falak', module: 'falak' },
      { href: '/dashboard/unit', label: 'Unit Organisasi', icon: 'unit', match: '/dashboard/unit', module: 'kepengurusan' },
      { href: '/dashboard/periode', label: 'Periode Khidmat', icon: 'periode', match: '/dashboard/periode', module: 'kepengurusan' },
      { href: '/dashboard/jabatan', label: 'Jabatan', icon: 'jabatan', match: '/dashboard/jabatan', module: 'kepengurusan' },
      { href: '/dashboard/penugasan-struktural', label: 'Penugasan Struktural', icon: 'penugasan', match: '/dashboard/penugasan-struktural', module: 'kepengurusan' },
      { href: '/dashboard/pengguna', label: 'Pengguna', icon: 'users', match: '/dashboard/pengguna', module: 'pengguna' },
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

    const parentAllowed = !item.module || canAccessModule(role, item.module)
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

// OWNER → "Owner", ADMIN_SEKRETARIAT → "Admin Sekretariat", PW → "PW".
export function formatRoleLabel(role: Role): string {
  return role
    .split('_')
    .map((word) => (word.length <= 2 ? word : word.charAt(0) + word.slice(1).toLowerCase()))
    .join(' ')
}