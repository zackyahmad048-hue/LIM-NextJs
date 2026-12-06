"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpenCheck,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Map,
  MapPinned,
  Megaphone,
  Newspaper,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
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

  return (
    <nav aria-label={label} className="flex flex-col gap-4">
      {groups.map((group, index) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p
            className={cn(
              "px-3 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase",
              isRail && "lg:block",
            )}
          >
            {group.label}
          </p>
          {isRail && index > 0 && (
            <div
              aria-hidden
              className={cn(
                "mx-2 border-t border-sidebar-border",
                "lg:hidden",
              )}
            />
          )}
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => {
              const Icon = icons[item.icon];
              const active = isItemActive(pathname, item);
              const itemIndex = drawerIndex++;

              const linkContent = (
                <>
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
                </>
              );

              const navItem = (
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
                  {linkContent}
                </Link>
              );

              return (
                <li key={item.href}>
                  {isRail ? (
                    <div className="flex items-center justify-between w-full">
                      {navItem}
                      {item.badge !== undefined && (
                        <Badge variant="secondary" className="ml-2 w-5 h-5 flex items-center justify-center p-0">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : {
                              duration: 0.24,
                              delay: 0.03 + itemIndex * 0.03,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      <div className="flex items-center justify-between w-full">
                        {navItem}
                        {item.badge !== undefined && (
                          <Badge variant="secondary" className="ml-2 w-5 h-5 flex items-center justify-center p-0">
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                    </motion.div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}