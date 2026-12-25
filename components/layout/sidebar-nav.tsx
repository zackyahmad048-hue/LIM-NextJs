"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
  BookOpenCheck,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LayoutGrid,
  Map,
  MapPinned,
  Megaphone,
  Newspaper,
  ShieldCheck,
  Users,
  Building2,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MOTION } from "@/components/motion/motion-tokens";
import type {
  NavGroup,
  NavIconKey,
  NavItem,
} from "@/components/layout/nav-config";

const icons: Record<NavIconKey, LucideIcon> = {
  overview: LayoutDashboard,
  letters: FileText,
  "wajib-khidmah": BookOpenCheck,
  safari: MapPinned,
  pesantren: GraduationCap,
  "daerah-binaan": Map,
  cms: Newspaper,
  dakwah: Megaphone,
  falak: Compass,
  security: ShieldCheck,
  users: Users,
  unit: Building2,
  periode: Calendar,
  pengguna: Users,
  matrix: LayoutGrid,
};

interface SidebarNavProps {
  groups: NavGroup[];
  /**
   * rail   — sidebar desktop: ikon + label.
   * drawer — di dalam Sheet mobile: target sentuh lebih besar.
   */
  variant: "rail" | "drawer";
  onNavigate?: () => void;
  label: string;
  /** Saat pencarian aktif, semua grup dan submenu terbuka agar hasil rekursif terlihat. */
  paksaBuka?: boolean;
}

function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.exact) return pathname === item.match;
  return pathname === item.match || pathname.startsWith(`${item.match}/`);
}

function isAnyDescendantActive(pathname: string, item: NavItem): boolean {
  if (isItemActive(pathname, item)) return true;
  return item.children?.some((child) => isAnyDescendantActive(pathname, child)) ?? false;
}

function hasActiveChild(pathname: string, item: NavItem): boolean {
  return item.children?.some((child) => isAnyDescendantActive(pathname, child)) ?? false;
}

/**
 * Stagger masuk item drawer: 150 ms delay, 50 ms per item, maksimal 6 item.
 * Lebih responsif untuk sheet navigation. Reduce tetap fade + stagger;
 * MotionProvider me-skip gerak y.
 */
export function staggerTransition(itemIndex: number) {
  const urutan = Math.max(0, Math.min(itemIndex, MOTION.maxStaggerItems - 1));
  return {
    duration: 0.25,
    delay: 0.15 + urutan * 0.05,
    ease: MOTION.ease,
  };
}

const KUNCI_LIPAT = "lim-sidebar-grup-terlipat";

function bacaLipat(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KUNCI_LIPAT);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function useGroupCollapse() {
  // Render pertama SELALU memakai default (grup aktif terbuka, lain terlipat):
  // server dan render pertama klien identik, storage dibaca setelah mount.
  const [lipatan, setLipatan] = useState<{
    terlipat: Record<string, boolean>;
    inert: Record<string, boolean>;
    terbaca: boolean;
  }>({ terlipat: {}, inert: {}, terbaca: false });

  useEffect(() => {
    const awal = bacaLipat();
    const inertAwal: Record<string, boolean> = {};
    for (const [label, lipat] of Object.entries(awal)) {
      if (lipat) inertAwal[label] = true;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLipatan({ terlipat: awal, inert: inertAwal, terbaca: true });
  }, []);

  const toggle = (label: string, sedangTerlipat: boolean) =>
    setLipatan((prev) => {
      const next = { ...prev.terlipat, [label]: !sedangTerlipat };
      try {
        window.localStorage.setItem(KUNCI_LIPAT, JSON.stringify(next));
      } catch {
        // storage ditolak (mode privat dlsb.): cukup di memori.
      }
      return { ...prev, terlipat: next };
    });

  const tandaiSelesaiAnimasi = (label: string, isCollapsed: boolean) =>
    setLipatan((prev) => ({ ...prev, inert: { ...prev.inert, [label]: isCollapsed } }));

  return {
    terlipat: lipatan.terlipat,
    toggle,
    terbaca: lipatan.terbaca,
    inertPanels: lipatan.inert,
    tandaiSelesaiAnimasi,
  };
}

function NavItemView({
  item,
  pathname,
  variant,
  index,
  onNavigate,
  anakTerbuka,
  toggleAnak,
  paksaBuka = false,
}: {
  item: NavItem;
  pathname: string;
  variant: "rail" | "drawer";
  index: number;
  onNavigate?: () => void;
  anakTerbuka: Record<string, boolean>;
  toggleAnak: (key: string, nilai: boolean) => void;
  paksaBuka?: boolean;
}) {
  const active = isAnyDescendantActive(pathname, item);
  // Hanya tautan paling spesifik yang memegang aria-current="page" (F17).
  const current = isItemActive(pathname, item) && !hasActiveChild(pathname, item);
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const Icon = icons[item.icon ?? 'overview'];
  const kunciAnak = `${variant}:${item.href}:${item.label}`;
  const anakAktif = hasActiveChild(pathname, item);
  const anakDibuka = paksaBuka || (anakTerbuka[kunciAnak] ?? anakAktif);
  const panelAnakId = `sidebar-anak-${variant}-${item.href.replace(/\W+/g, "-")}`;

  const link = (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={variant === "rail" ? item.label : undefined}
      aria-current={current ? "page" : undefined}
      className={cn(
        "group/nav relative flex items-center gap-3 rounded-lg text-sm font-medium outline-none transition-[background-color,color] duration-150",
        "focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
        "min-h-11 w-full justify-start px-3",
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-sidebar-primary"
        />
      )}
      <Icon aria-hidden className={cn("size-5 shrink-0", active && "text-sidebar-primary")} />
      <span className="truncate">{item.label}</span>
      {item.badge !== undefined && (
        <Badge
          variant="secondary"
          className={cn(
            "h-5 shrink-0 px-1 tabular-nums",
            !hasChildren && "ml-auto",
            hasChildren && "ml-2",
          )}
        >
          {Number(item.badge) > 99 ? "99+" : item.badge}
        </Badge>
      )}
    </Link>
  );

  const animasi = variant === "drawer"
    ? {
        initial: { opacity: 0, y: MOTION.enterY },
        animate: { opacity: 1, y: 0 },
        transition: staggerTransition(index),
      }
    : {};

  return (
    <motion.li key={`${item.href}-${item.label}`} {...animasi}>
      <div className="flex items-center gap-1">
        <div className="min-w-0 flex-1">{link}</div>
        {hasChildren && (
          <button
            type="button"
            onClick={() => toggleAnak(kunciAnak, anakDibuka)}
            aria-expanded={anakDibuka}
            aria-controls={panelAnakId}
            aria-label={`${anakDibuka ? "Tutup" : "Buka"} submenu ${item.label}`}
            className="grid size-11 shrink-0 place-items-center rounded-lg text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
          >
            <ChevronDown
              aria-hidden
              className={cn(
                "ml-auto size-4 transition-transform motion-reduce:transition-none",
                !anakDibuka && "-rotate-90",
              )}
            />
          </button>
        )}
      </div>
      {hasChildren && item.children && (
        <ul id={panelAnakId} hidden={!anakDibuka} className="flex flex-col gap-1 pl-4">
          {item.children.map((child, childIndex) => (
            <NavItemView
              key={`${child.href}-${child.label}`}
              item={child}
              pathname={pathname}
              variant={variant}
              index={index + 1 + childIndex}
              onNavigate={onNavigate}
              anakTerbuka={anakTerbuka}
              toggleAnak={toggleAnak}
              paksaBuka={paksaBuka}
            />
          ))}
        </ul>
      )}
    </motion.li>
  );
}

export function SidebarNav({
  groups,
  variant,
  onNavigate,
  label,
  paksaBuka = false,
}: SidebarNavProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const isRail = variant === "rail";
  let drawerIndex = 0;
  const [anakTerbuka, setAnakTerbuka] = useState<Record<string, boolean>>({});
  const { terlipat, toggle, terbaca, inertPanels, tandaiSelesaiAnimasi } = useGroupCollapse();

  const toggleAnak = (key: string, nilai: boolean) =>
    setAnakTerbuka((prev) => ({ ...prev, [key]: !nilai }));

  return (
    <nav aria-label={label} className="flex flex-col gap-4">
      {groups.map((group, index) => {
        // ID unik per varian: rail dan drawer dirender berdampingan di DOM.
        const panelId = `sidebar-panel-${variant}-${group.label.replace(/\W+/g, "-").toLowerCase()}`;
        const grupAktif = group.items.some((item) => isAnyDescendantActive(pathname, item));
        const isCollapsed = paksaBuka
          ? false
          : terbaca
            ? (terlipat[group.label] ?? !grupAktif)
            : !grupAktif;
        return (
          <div key={group.label} className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => toggle(group.label, isCollapsed)}
              aria-label={isRail ? group.label : undefined}
              aria-expanded={!isCollapsed}
              aria-controls={panelId}
              className={cn(
                "relative flex items-center justify-between gap-2 rounded-md px-3 pb-1 pr-8 text-left text-sm font-medium tracking-wide text-muted-foreground uppercase outline-none transition-colors hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
                isRail ? "min-h-11 justify-center lg:min-h-0 lg:justify-between" : "min-h-11",
                isRail && "lg:block",
              )}
            >
              {group.label}
              <ChevronDown
                aria-hidden
                className={cn(
                  "absolute right-3 size-3.5 shrink-0 transition-transform motion-reduce:transition-none",
                  isCollapsed && "-rotate-90",
                  isRail && "hidden lg:block",
                )}
              />
            </button>
            {isRail && index > 0 && (
              <div
                aria-hidden
                className={cn("mx-2 border-t border-sidebar-border", "lg:hidden")}
              />
            )}
            <motion.div
              id={panelId}
              initial={false}
              animate={{ height: isCollapsed ? 0 : "auto", opacity: isCollapsed ? 0 : 1 }}
              // Sebelum storage terbaca, animasi ditahan (durasi 0) supaya
              // pemulihan lipatan tidak kedip.
              transition={!terbaca ? { duration: 0 } : { duration: 0.25, ease: MOTION.ease }}
              style={{ overflow: isCollapsed ? "hidden" : undefined }}
              inert={inertPanels[group.label] || (Boolean(reduceMotion) && isCollapsed) ? true : undefined}
              onAnimationComplete={() => tandaiSelesaiAnimasi(group.label, isCollapsed)}
              className="flex flex-col gap-1"
            >
              <ul className="flex flex-col gap-1">
                {group.items.map((item) => (
                  <NavItemView
                    key={`${item.href}-${item.label}`}
                    item={item}
                    pathname={pathname}
                    variant={variant}
                    index={drawerIndex++}
                    onNavigate={onNavigate}
                    anakTerbuka={anakTerbuka}
                    toggleAnak={toggleAnak}
                    paksaBuka={paksaBuka}
                  />
                ))}
              </ul>
            </motion.div>
          </div>
        );
      })}
    </nav>
  );
}
