"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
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
import { ease } from "@/components/motion/create-motion-transition";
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
   * rail   — sidebar desktop: always shows icon + label.
   * drawer — di dalam Sheet mobile: selalu ikon + label, target sentuh lebih besar.
   */
  variant: "rail" | "drawer";
  onNavigate?: () => void;
  label: string;
}

function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.exact) return pathname === item.match;
  return pathname === item.match || pathname.startsWith(`${item.match}/`);
}

// Check if any descendant is active
function isAnyDescendantActive(pathname: string, item: NavItem): boolean {
  if (isItemActive(pathname, item)) return true;
  if (item.children) {
    return item.children.some((child) => isAnyDescendantActive(pathname, child));
  }
  return false;
}

function RenderNavItem({
  item,
  pathname,
  isRail,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  isRail: boolean;
  onNavigate?: () => void;
}) {
  const active = isAnyDescendantActive(pathname, item);
  const hasChildren = item.children && item.children.length > 0;
  const Icon = icons[item.icon ?? 'overview'];

  return (
    <li key={item.href} className="relative">
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={onNavigate}
          title={isRail ? item.label : undefined}
          aria-current={active ? "page" : undefined}
          className={cn(
            "group/nav relative flex items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-[background-color,color,transform] duration-200",
            "focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
            isRail
              ? "min-h-10 w-full justify-start"
              : "min-h-11 w-full justify-between",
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
          <Icon
            aria-hidden
            className={cn(
              "size-5 shrink-0 transition-colors",
              active && "text-sidebar-primary",
            )}
          />
          <span
            className={cn(
              isRail && "lg:inline-flex",
            )}
          >
            {item.label}
          </span>
          {hasChildren && (
            <svg
              className="ml-auto size-4 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </Link>
        {item.badge !== undefined && (
          <Badge variant="secondary" className="ml-2 w-5 h-5 flex items-center justify-center p-0">
            {item.badge}
          </Badge>
        )}
      </div>
      {hasChildren && item.children && (
        <ul className="mt-1 flex flex-col gap-1 pl-4">
          {item.children.map((child) => (
            <RenderNavItem
              key={child.href}
              item={child}
              pathname={pathname}
              isRail={isRail}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function RenderNavItemDrawer ({
  item,
  pathname,
  isRail,
  reduceMotion,
  itemIndex,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  isRail: boolean;
  reduceMotion: boolean;
  itemIndex: number;
  onNavigate?: () => void;
}) {
  const active = isAnyDescendantActive(pathname, item);
  const hasChildren = item.children && item.children.length > 0;
  const Icon = icons[item.icon ?? 'overview'];

  return (
    <motion.div
      initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={staggerTransition(itemIndex, reduceMotion)}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={onNavigate}
          title={isRail ? item.label : undefined}
          aria-current={active ? "page" : undefined}
          className={cn(
            "group/nav relative flex items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-[background-color,color,transform] duration-200",
            "focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
            "min-h-11 w-full justify-between",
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
          <Icon
            aria-hidden
            className={cn(
              "size-5 shrink-0 transition-colors",
              active && "text-sidebar-primary",
            )}
          />
          <span className="lg:inline-flex">{item.label}</span>
          {hasChildren && (
            <svg
              className="ml-auto size-4 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </Link>
        {item.badge !== undefined && (
          <Badge variant="secondary" className="ml-2 w-5 h-5 flex items-center justify-center p-0">
            {item.badge}
          </Badge>
        )}
      </div>
      {hasChildren && item.children && (
        <ul className="mt-1 flex flex-col gap-1 pl-4">
          {item.children.map((child, childIndex) => (
            <RenderNavItemDrawer
              key={child.href}
              item={child}
              pathname={pathname}
              isRail={isRail}
              reduceMotion={reduceMotion}
              itemIndex={itemIndex + 1 + childIndex}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </motion.div>
  );
}

/**
 * Transition stagger masuk item (drawer): 30ms per item, 240ms durasi,
 * hanya transform/opacity. Reduced motion: tanpa animasi (durasi 0).
 */
export function staggerTransition(itemIndex: number, reduceMotion: boolean | null) {
  if (reduceMotion) return { duration: 0 };
  return { duration: 0.24, delay: 0.03 + itemIndex * 0.03, ease };
}

const KUNCI_LIPAT = "lim-sidebar-grup-terlipat";

function bacaLipat(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(KUNCI_LIPAT);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function useGroupCollapse() {
  // Render pertama SELALU kosong: render server dan render pertama klien sama,
  // jadi tidak ada hydration mismatch. Storage baru dibaca setelah mount.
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
    // Pemulihan setelah mount memang harus setState di effect: itu satu-satunya
    // titik di mana storage klien boleh dibaca tanpa hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLipatan({ terlipat: awal, inert: inertAwal, terbaca: true });
  }, []);

  const toggle = (label: string) =>
    setLipatan((prev) => {
      const next = { ...prev.terlipat, [label]: !prev.terlipat[label] };
      try {
        window.sessionStorage.setItem(KUNCI_LIPAT, JSON.stringify(next));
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

export function SidebarNav({
  groups,
  variant,
  onNavigate,
  label,
}: SidebarNavProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const isRail = variant === "rail";
  let drawerIndex = 0;
  const { terlipat, toggle, terbaca, inertPanels, tandaiSelesaiAnimasi } = useGroupCollapse();

  return (
    <nav aria-label={label} className="flex flex-col gap-4">
      {groups.map((group, index) => {
        // ID unik per varian: rail dan drawer dirender berdampingan di DOM.
        const panelId = `sidebar-panel-${variant}-${group.label.replace(/\W+/g, "-").toLowerCase()}`;
        // Grup yang memuat halaman aktif selalu terbuka, meski tersimpan terlipat.
        const grupAktif = group.items.some((item) => isAnyDescendantActive(pathname, item));
        const isCollapsed = Boolean(terlipat[group.label]) && !grupAktif;
        return (
        <div key={group.label} className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => toggle(group.label)}
            aria-expanded={!isCollapsed}
            aria-controls={panelId}
            className={cn(
              "relative flex items-center justify-between gap-2 rounded-md px-3 pb-1 pr-8 text-left text-xs font-medium tracking-wide text-muted-foreground uppercase outline-none transition-colors hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
              // Rail desktop: label grup tetap rapat seperti sebelumnya.
              isRail ? "min-h-0" : "min-h-11",
              isRail && "lg:block",
            )}
          >
            {group.label}
            <ChevronDown
              aria-hidden
              className={cn(
                "absolute right-3 size-3.5 shrink-0 transition-transform motion-reduce:transition-none",
                isCollapsed && "-rotate-90",
              )}
            />
          </button>
          {isRail && index > 0 && (
            <div
              aria-hidden
              className={cn(
                "mx-2 border-t border-sidebar-border",
                "lg:hidden",
              )}
            />
          )}
          <motion.div
            id={panelId}
            initial={false}
            animate={{ height: isCollapsed ? 0 : "auto", opacity: isCollapsed ? 0 : 1 }}
            // Sebelum storage terbaca, animasi ditahan (durasi 0) supaya
            // pemulihan lipatan tidak kedip.
            transition={reduceMotion || !terbaca
              ? { duration: 0 }
              : { duration: 0.22, ease }
            }
            style={{ overflow: isCollapsed ? "hidden" : undefined }}
            // Browser: inert menyusul onAnimationComplete. Reduced motion:
            // tanpa animasi, jadi inert langsung dipasang.
            inert={inertPanels[group.label] || (Boolean(reduceMotion) && isCollapsed) ? true : undefined}
            onAnimationComplete={() => tandaiSelesaiAnimasi(group.label, isCollapsed)}
            className="flex flex-col gap-1"
          >
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => {
              const itemIndex = drawerIndex++;
              const hasChildren = item.children && item.children.length > 0;

              // Rail variant renders top-level items inline
              if (variant === "rail") {
                return (
                  <React.Fragment key={item.href}>
                    <RenderNavItem
                      item={item}
                      pathname={pathname}
                      isRail={isRail}
                      onNavigate={onNavigate}
                    />
                  </React.Fragment>
                );
              }

              // Drawer variant with animation
              if (hasChildren) {
                return (
                  <React.Fragment key={item.href}>
                    <RenderNavItemDrawer
                      item={item}
                      pathname={pathname}
                      isRail={isRail}
                      reduceMotion={reduceMotion ?? false}
                      itemIndex={itemIndex}
                      onNavigate={onNavigate}
                    />
                  </React.Fragment>
                );
              }

              // Leaf item without children (drawer variant)
              const Icon = icons[item.icon ?? 'overview'];
              const active = isAnyDescendantActive(pathname, item);
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={staggerTransition(itemIndex, reduceMotion)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={isRail ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group/nav relative flex items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-[background-color,color,transform] duration-200",
                        "focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
                        isRail
                          ? "min-h-10 w-full justify-start"
                          : "min-h-11 w-full justify-between",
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
                      <Icon
                        aria-hidden
                        className={cn(
                          "size-5 shrink-0 transition-colors",
                          active && "text-sidebar-primary",
                        )}
                      />
                      <span
                        className={cn(
                          isRail && "lg:inline-flex",
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                    {item.badge !== undefined && (
                      <Badge variant="secondary" className="ml-2 w-5 h-5 flex items-center justify-center p-0">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </ul>
          </motion.div>
        </div>
        );
      })}
    </nav>
  );
}