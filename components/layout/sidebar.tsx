import { SidebarShell } from '@/components/layout/sidebar-shell'
import { getAccountNavGroups, getNavGroups } from '@/components/layout/nav-config'
import type { Role } from '@/generated/client'
import type { LIMUser } from '@/types/auth'

interface SidebarProps {
  role: Role
  user?: LIMUser
}

// Menu dihitung di server dari izin role.
export function Sidebar({ role, user }: SidebarProps) {
  return (
    <SidebarShell
      groups={getNavGroups(role)}
      accountGroups={getAccountNavGroups(role)}
      userName={user?.name}
      userEmail={user?.email}
      userImage={user?.image}
      role={role}
    />
  )
}