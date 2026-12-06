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
  href?: string
  label: string
  icon?: NavIconKey
  /** Prefix rute untuk menandai item aktif. Default: sama dengan href. */
  match?: string
  /** Aktif hanya bila pathname persis sama (mis. Ringkasan). */
  exact?: boolean
  /** Kunci modul pada canAccessModule. Tanpa module = tampil untuk semua role. */
  module?: string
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
      {
        label: 'Database',
        children: [
          {
            href: '/dashboard/safari/titik',
            label: 'Data Safari Ramadan',
            icon: 'safari',
            module: 'safari',
          },
          {
            href: '/dashboard/pesantren/sekolah-mitra',
            label: 'Data Pesantren Ramadan',
            icon: 'pesantren',
            module: 'pesantren-ramadan',
          },
        ],
      },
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
        ],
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
      {
        href: '/dashboard/cms/artikel',
        label: 'CMS',
        icon: 'cms',
        match: '/dashboard/cms',
        module: 'cms',
        children: [
          {
            href: '/dashboard/falak/konfigurasi',
            label: 'Falak',
            icon: 'falak',
            match: '/dashboard/falak',
            module: 'falak',
          },
        ],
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

function resolveItem(item: NavItemDefinition, role: Role, badgeCounts?: BadgeCounts): NavItem | null {
  // Resolve children if present first
  if (item.children) {
    const resolvedChildren = item.children
      .map((child) => resolveItem(child, role, badgeCounts))
      .filter((child): child is NavItem => child !== null)

    if (resolvedChildren.length === 0) return null

    // For parent with children, check module only if no accessible children exist
    // Parent is accessible if at least one child is accessible (module check on parent is secondary)
    if (item.module && !canAccessModule(role, item.module)) {
      // Check if any child doesn't require module access (is accessible via child's permission)
      const anyChildAccess = item.children.some((child) => child.module && canAccessModule(role, child.module))
      if (!anyChildAccess) return null
    }

    const countKey = item.badge
    const rawCount = countKey ? badgeCounts?.[countKey] : undefined
    const count = typeof rawCount === 'number' && rawCount > 0 ? rawCount : undefined

    // Parent href defaults to first child's href if not specified
    const effectiveHref = item.href ?? resolvedChildren[0].href
    const effectiveMatch = item.match ?? effectiveHref
    // Parent icon defaults to first child's icon if not specified
    const effectiveIcon = item.icon ?? resolvedChildren[0].icon

    return {
      href: effectiveHref,
      label: item.label,
      icon: effectiveIcon,
      match: effectiveMatch,
      exact: item.exact ?? false,
      badge: count,
      children: resolvedChildren,
    }
  }

  // Check if parent has module and if role can access it (for leaf items)
  if (item.module && !canAccessModule(role, item.module)) return null

  // Leaf item without children
  const countKey = item.badge
  const rawCount = countKey ? badgeCounts?.[countKey] : undefined
  const count = typeof rawCount === 'number' && rawCount > 0 ? rawCount : undefined

  // Leaf items must have href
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
  badgeCounts?: BadgeCounts,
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