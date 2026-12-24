'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { SignOutButton } from '@/components/layout/sign-out-button'
import { formatRoleLabel } from '@/components/layout/nav-config'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import type { NavGroup, NavItem, Role } from '@/components/layout/nav-config'
import { judulRute } from '@/components/layout/route-titles'

export const judulHalamanMobile = judulRute

interface SidebarShellProps {
  groups: NavGroup[]
  accountGroups: NavGroup[]
  userName?: string | null
  userEmail?: string | null
  userImage?: string | null
  role?: Role
}

export function SidebarShell({
  groups,
  accountGroups,
  userName,
  userEmail,
  userImage,
  role,
}: SidebarShellProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  // Filter terikat pada pathname: berpindah halaman otomatis menghapus pencarian tanpa effect.
  const [searchState, setSearchState] = useState<{ pathname: string; value: string }>({
    pathname: '',
    value: '',
  })
  const searchFilter = searchState.pathname === pathname ? searchState.value : ''
  const mobileSearchRef = useRef<HTMLInputElement>(null)
  const desktopSearchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      const desktop = typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 1024px)').matches
        : false
      if (desktop) {
        desktopSearchRef.current?.focus()
        return
      }
      setMobileOpen(true)
      requestAnimationFrame(() => mobileSearchRef.current?.focus())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function setSearchFilter(value: string) {
    setSearchState({ pathname, value })
  }

  function closeMobile() {
    setMobileOpen(false)
    setSearchFilter('')
  }

  // Pencarian rekursif: kecocokan pada anak tetap menampilkan induknya.
  function filterItem(item: NavItem, kata: string): NavItem | null {
    const cocok =
      item.label.toLowerCase().includes(kata) ||
      item.href.toLowerCase().includes(kata)
    const anak = item.children
      ?.map((child) => filterItem(child, kata))
      .filter((child): child is NavItem => child !== null) ?? []
    if (cocok) {
      return { ...item, children: item.children && anak.length > 0 ? anak : item.children }
    }
    return anak.length > 0 ? { ...item, children: anak } : null
  }

  const kata = searchFilter.trim().toLowerCase()
  const filteredGroups = !kata
    ? groups
    : groups
        .map((group) => ({
          ...group,
          items: group.items
            .map((item) => filterItem(item, kata))
            .filter((item): item is NavItem => item !== null),
        }))
        .filter((group) => group.items.length > 0)
  const tidakAdaHasil = kata.length > 0 && filteredGroups.length === 0

  const initials = userName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      {/* Top bar tipis mobile: hamburger + judul halaman, di luar aliran konten */}
      <header
        data-slot="mobile-topbar"
        className="sticky top-0 z-40 flex h-[calc(3rem+env(safe-area-inset-top))] shrink-0 items-center gap-1 border-b border-border bg-background pl-[max(0.25rem,env(safe-area-inset-left))] pr-4 pt-[env(safe-area-inset-top)] md:hidden"
      >
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-11"
                aria-label="Buka menu navigasi"
                aria-keyshortcuts="Control+K Meta+K"
              >
                <Menu className="size-5" />
              </Button>
            }
          />
          <SheetContent
            side="left"
            className="w-72 bg-sidebar text-sidebar-foreground pl-[max(env(safe-area-inset-left),0px)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            <SheetHeader className="border-b border-sidebar-border">
              <SheetTitle className="flex items-center gap-3">
                <Image src="/logo_lim.svg" alt="" width={28} height={31} unoptimized loading="eager" />
                <span className="text-sm font-semibold tracking-tight">LIM Platform</span>
              </SheetTitle>
              <SheetDescription className="sr-only">Menu navigasi dashboard</SheetDescription>
            </SheetHeader>

            {/* Mobile search filter */}
            <div className="px-3 pt-3 pb-2">
              <div className="relative">
                <Search
                  aria-hidden
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                />
                <Input
                  type="search"
                  ref={mobileSearchRef}
                  placeholder="Cari menu..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="pl-9 h-9 text-sm"
                  aria-label="Cari menu"
                  aria-keyshortcuts="Control+K Meta+K"
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 pb-3">
              <SidebarNav
                groups={filteredGroups}
                onNavigate={closeMobile}
                variant="drawer"
                label="Menu dashboard"
                paksaBuka={Boolean(kata)}
              />
              {tidakAdaHasil && (
                <p role="status" className="px-3 py-6 text-center text-sm text-muted-foreground">
                  Tidak ada menu yang cocok dengan &quot;{searchFilter}&quot;.
                </p>
              )}
              {accountGroups.length > 0 && (
                <div className="border-t border-sidebar-border pt-3 mt-auto">
                  <SidebarNav
                    groups={accountGroups.filter((g) => g.items.length > 0)}
                    onNavigate={closeMobile}
                    variant="drawer"
                    label="Menu akun"
                  />
                </div>
              )}
            </div>

            <div className="border-t border-sidebar-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <div className="mb-2 flex items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/5 p-2">
                <Avatar className="h-10 w-10 border border-sidebar-border">
                  {userImage && <AvatarImage src={userImage} alt={userName ?? ''} />}
                  <AvatarFallback className="bg-sidebar-primary/20 text-sidebar-primary">
                    {initials ?? 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-sidebar-foreground">
                    {userName ?? userEmail ?? 'Pengguna'}
                  </p>
                  {role && (
                    <Badge
                      variant="secondary"
                      className="mt-0.5 w-fit bg-sidebar-primary/20 text-sidebar-primary text-sm"
                    >
                      {formatRoleLabel(role)}
                    </Badge>
                  )}
                </div>
              </div>
              <SignOutButton compact />
            </div>
          </SheetContent>
        </Sheet>
        <p className="truncate text-base font-semibold tracking-tight text-foreground">
          {judulHalamanMobile(pathname, groups, accountGroups)}
        </p>
      </header>

      {/* Desktop full-height sidebar */}
      <aside className="hidden w-20 shrink-0 flex-col gap-2 overflow-y-auto border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 motion-reduce:transition-none md:sticky md:top-0 md:flex md:h-dvh lg:w-72">
        {/* Logo/Header */}
        <Link
          href="/dashboard"
          className="flex h-16 shrink-0 items-center justify-center gap-3 border-b border-sidebar-border px-2 outline-none focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 lg:justify-start lg:px-4"
        >
          <Image src="/logo_lim.svg" alt="" width={28} height={31} unoptimized loading="eager" className="shrink-0" />
          <span className="hidden text-sm font-semibold tracking-tight lg:inline">LIM Platform</span>
        </Link>

        {/* Mobile hamburger for small screens (hidden on md+) */}
        <div className="flex items-center justify-between px-3 pt-3 pb-2 md:hidden">
          <span className="text-sm font-medium tracking-tight text-muted-foreground uppercase">
            Menu
          </span>
        </div>

        {/* Desktop search filter */}
        <div className="hidden px-3 pt-1 pb-2 lg:block">
          <div className="relative">
            <Search
              aria-hidden
              className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
            />
            <Input
              type="search"
              ref={desktopSearchRef}
              placeholder="Cari menu..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="pl-9 h-9 text-sm"
              aria-label="Cari menu"
              aria-keyshortcuts="Control+K Meta+K"
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto p-3">
          <SidebarNav
            groups={filteredGroups}
            variant="rail"
            label="Menu dashboard"
            paksaBuka={Boolean(kata)}
          />
          {tidakAdaHasil && (
            <p role="status" className="px-3 py-6 text-center text-sm text-muted-foreground">
              Tidak ada menu yang cocok dengan &quot;{searchFilter}&quot;.
            </p>
          )}
        </div>

        {/* Account footer */}
        <div className="border-t border-sidebar-border p-3">
          <div className="mb-2 flex items-center justify-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/5 p-2 lg:justify-start">
            <Avatar className="h-10 w-10 border border-sidebar-border">
              {userImage && <AvatarImage src={userImage} alt={userName ?? ''} />}
              <AvatarFallback className="bg-sidebar-primary/20 text-sidebar-primary">
                {initials ?? 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 flex-1 lg:block">
              <p className="text-sm font-medium text-sidebar-foreground">
                {userName ?? userEmail ?? 'Pengguna'}
              </p>
              {role && (
                <Badge
                  variant="secondary"
                  className="mt-0.5 w-fit bg-sidebar-primary/20 text-sidebar-primary text-sm"
                >
                  {formatRoleLabel(role)}
                </Badge>
              )}
            </div>
          </div>
          <SignOutButton compact />
        </div>
      </aside>
    </>
  )
}