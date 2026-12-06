import { canAccessModule } from '@/modules/authentication/domain/permissions'
import type { Role } from '@/generated/client'
export { Role }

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

interface NavItemDefinition {
  href: string
  label: string
  icon: NavIconKey
  /** Prefix rute untuk menandai item aktif. Default: sama dengan href. */
  match?: string
  /** Aktif hanya bila pathname persis sama (mis. Ringkasan). */
  exact?: boolean
  /** Kunci modul pada canAccessModule. Tanpa module = tampil untuk semua role. */
  module?: string
  /** Badge key for displaying real counts. Count looked up from badgeCounts map. */
  badge?: string
}

interface NavGroupDefinition {
  label: string
  items: NavItemDefinition[]
}

export interface NavItem {
  href: string
  label: string
  icon: NavIconKey
  match: string
  exact: boolean
  /** Optional badge key for displaying counts (e.g., 'taskQueue', 'persuratan', 'safari', 'dakwah'). */
  badge?: number | string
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
    label: 'SEKRETARIAT',
    items: [
      { href: '/dashboard/letters', label: 'Persuratan', icon: 'letters', module: 'persuratan', badge: 'letters' },
      { href: '/dashboard/pengguna', label: 'Pengguna & Akses', icon: 'users', module: 'pengguna' },
    ],
  },
  {
    label: 'PROGRAM LAPANGAN',
    items: [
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
        href: '/dashboard/safari/titik',
        label: 'Safari Ramadan',
        icon: 'safari',
        match: '/dashboard/safari',
        module: 'safari',
        badge: 'safari',
      },
      {
        href: '/dashboard/pesantren/sekolah-mitra',
        label: 'Pesantren Ramadan',
        icon: 'pesantren',
        match: '/dashboard/pesantren',
        module: 'pesantren-ramadan',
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
    label: 'DAKWAH & PUBLIKASI',
    items: [
      {
        href: '/dashboard/cms/artikel',
        label: 'CMS',
        icon: 'cms',
        match: '/dashboard/cms',
        module: 'cms',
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
        href: '/dashboard/falak/konfigurasi',
        label: 'Falak',
        icon: 'falak',
        match: '/dashboard/falak',
        module: 'falak',
      },
    ],
  },
]

const securityDefinition: NavGroupDefinition = {
  label: 'Akun',
  // Halaman Keamanan (MFA) sudah dihapus; grup kosong tidak ditampilkan oleh resolveGroups.
  items: [],
}

export interface BadgeCounts {
  [key: string]: number | undefined
}

function resolveGroups(
  definition: NavGroupDefinition[],
  role: Role,
  badgeCounts?: BadgeCounts,
): NavGroup[] {
  return definition
    .map((group): NavGroup | null => {
      const resolvedItems = group.items
        .filter((item) => !item.module || canAccessModule(role, item.module))
        .map((item) => {
          // If badge key is specified, look up the count; otherwise undefined
          const countKey = item.badge
          const rawCount = countKey ? badgeCounts?.[countKey] : undefined
          // Only show badge when count is a positive number
          const count = (typeof rawCount === 'number' && rawCount > 0) ? rawCount : undefined
          return {
            href: item.href,
            label: item.label,
            icon: item.icon,
            match: item.match ?? item.href,
            exact: item.exact ?? false,
            badge: count,
          }
        })
      // Grup tanpa item yang boleh diakses tidak ditampilkan.
      if (resolvedItems.length === 0) return null
      return {
        label: group.label,
        items: resolvedItems,
      }
    })
    .filter((group): group is NavGroup => group !== null)
}

// Menu dibangun dari izin role (canAccessModule). Menyembunyikan menu bukan pengamanan —
// Server Action dan proxy.ts tetap memeriksa akses.
export function getNavGroups(role: Role, badgeCounts?: BadgeCounts): NavGroup[] {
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