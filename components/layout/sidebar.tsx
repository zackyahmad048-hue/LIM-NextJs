import { SidebarShell } from '@/components/layout/sidebar-shell'
import { getAccountNavGroups, getNavGroups } from '@/components/layout/nav-config'
import type { Role } from '@/generated/client'
import type { LIMUser } from '@/types/auth'
import type { BadgeCounts } from '@/components/layout/nav-config'

interface SidebarProps {
  role: Role
  user?: LIMUser
  badgeCounts?: BadgeCounts
}

// Menu dihitung di server dari izin role.
export function Sidebar({ role, user, badgeCounts }: SidebarProps) {
  return (
    <SidebarShell
      groups={getNavGroups(role, badgeCounts)}
      accountGroups={getAccountNavGroups(role)}
      userName={user?.name}
      userEmail={user?.email}
      userImage={user?.image}
      role={role}
    />
  )
}