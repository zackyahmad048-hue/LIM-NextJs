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

// Judul top bar mobile: nama halaman aktif (nav/peran/route) agar tidak generik.
const JUDUL_ROUTE: Array<[string, string]> = [
  ['/dashboard/letters/new', 'Buat Surat'],
  ['/dashboard/letters', 'Persuratan'],
  ['/dashboard/matrix', 'Matrix Hak Akses'],
  ['/dashboard/pengguna', 'Pengguna'],
  ['/dashboard/unit', 'Unit Organisasi'],
  ['/dashboard/periode', 'Periode Khidmat'],
  ['/dashboard/penugasan', 'Penugasan Struktural'],
  ['/dashboard/profil', 'Profil'],
  ['/dashboard/ganti-sandi', 'Ganti Sandi'],
  ['/dashboard/safari/jurnal', 'Safari Ramadan: Jurnal Harian'],
  ['/dashboard/safari/laporan', 'Safari Ramadan: Laporan'],
  ['/dashboard/safari/delegasi', 'Safari Ramadan'],
  ['/dashboard/wajib-khidmah/laporan/absensi', 'Absensi Harian'],
  ['/dashboard/wajib-khidmah/laporan/rekap', 'Rekap Bulanan'],
  ['/dashboard/wajib-khidmah/laporan', 'Wajib Khidmah — Laporan Mingguan'],
  ['/dashboard/wajib-khidmah/penugasan', 'Wajib Khidmah — Penugasan'],
  ['/dashboard/wajib-khidmah/permohonan', 'Wajib Khidmah — Permohonan'],
  ['/dashboard/wajib-khidmah/evaluasi', 'Wajib Khidmah — Evaluasi Kasus'],
  ['/dashboard/wajib-khidmah/jadwal', 'Wajib Khidmah — Jadwal Tahun Ajaran'],
  ['/dashboard/wajib-khidmah/cross-check', 'Wajib Khidmah — Cross-Check'],
  ['/dashboard/wajib-khidmah', 'Wajib Khidmah'],
  ['/dashboard/pesantren/laporan', 'Pesantren Ramadan — Laporan Harian Pengajar'],
  ['/dashboard/pesantren/penugasan', 'Pesantren Ramadan — Penugasan Pengajar'],
  ['/dashboard/pesantren/sekolah-mitra', 'Pesantren Ramadan — Sekolah Mitra'],
  ['/dashboard/pesantren/umpan-balik', 'Pesantren Ramadan — Umpan Balik'],
  ['/dashboard/pesantren/bank-materi', 'Pesantren Ramadan — Bank Materi'],
  ['/dashboard/pesantren', 'Pesantren Ramadan'],
  ['/dashboard/falak/konfigurasi', 'Falak — Jadwal Shalat'],
  ['/dashboard/falak', 'Falak'],
  ['/dashboard/cms/kategori', 'CMS — Kategori Artikel'],
  ['/dashboard/cms/artikel', 'CMS — Artikel'],
  ['/dashboard/cms', 'CMS'],
  ['/dashboard/dakwah/konten', 'Dakwah Digital — Konten'],
  ['/dashboard/dakwah/event', 'Dakwah Digital — Event'],
  ['/dashboard/dakwah', 'Dakwah Digital'],
  ['/dashboard/daerah-binaan/laporan', 'Daerah Binaan — Laporan Bulanan'],
  ['/dashboard/daerah-binaan', 'Daerah Binaan'],
]

export function judulHalamanMobile(pathname: string, groups: NavGroup[], accountGroups: NavGroup[] = []): string {
  if (pathname === '/dashboard' || pathname === '/dashboard/') return 'Beranda'
  let judul: string | null = null
  let panjang = -1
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
  for (const group of [...groups, ...accountGroups]) {
    for (const item of group.items) kunjungi(item)
  }
  if (judul) return judul
  const cocok = JUDUL_ROUTE.find(([path]) => pathname === path || pathname.startsWith(`${path}/`))
  if (cocok) return cocok[1]
  return 'Beranda'
}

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
  const [searchFilter, setSearchFilter] = useState('')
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

  function closeMobile() {
    setMobileOpen(false)
    setSearchFilter('')
  }

  const filteredGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.label.toLowerCase().includes(searchFilter.toLowerCase()) ||
          item.href.toLowerCase().includes(searchFilter.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0)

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
                <Image src="/logo_lim.svg" alt="" width={28} height={31} unoptimized />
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
              />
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
          <Image src="/logo_lim.svg" alt="" width={28} height={31} unoptimized className="shrink-0" />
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
          />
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