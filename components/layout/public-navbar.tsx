// src/components/layout/public-navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/widgets/theme-toggle";
import { MOTION, enterTransition } from "@/components/motion/motion-tokens";
import { PublicFullscreenMenu } from "@/components/layout/public-fullscreen-menu";

const navigationItems = [
  { label: "Beranda", href: "/" },
  { label: "Artikel", href: "/artikel" },
  { label: "Jadwal Shalat", href: "/falak" },
  { label: "Verifikasi Surat", href: "/verifikasi" },
  { label: "Tentang", href: "/tentang" },
  { label: "Permohonan Guru Bantu", href: "/permohonan-guru-bantu" },
] as const;

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 motion-safe:sm:transition-[top,padding] motion-safe:duration-500 motion-safe:ease-in-out motion-reduce:transition-none",
        // viewport-fit=cover membuat notch/iOS menutupi bagian atas layar. Pill melayang
        // didorong ke bawah notch; env()=0 di perangkat non-notch → tampilan tidak berubah.
        scrolled
          ? "top-0 px-0"
          : "top-[calc(0.75rem_+_env(safe-area-inset-top))] px-4 sm:top-[calc(1rem_+_env(safe-area-inset-top))] sm:px-6",
      )}
    >
      <div
        className={cn(
          "mx-auto w-full motion-safe:sm:transition-[max-width,border-radius,border-color,background-color,box-shadow,backdrop-filter] motion-safe:duration-500 motion-safe:ease-in-out motion-reduce:transition-none",
          // scrolled: bar lebar-penuh — latar membungkus area status bar, konten di bawah notch.
          scrolled
            ? "max-w-full rounded-none border-b border-border/80 bg-background/95 pt-[env(safe-area-inset-top)] shadow-sm sm:bg-background/88 sm:backdrop-blur-xl"
            : "max-w-6xl rounded-2xl border border-border/60 bg-background/95 shadow-[0_8px_30px_-24px_oklch(0.147_0.004_49.3/0.35)] sm:bg-background/72 sm:backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md outline-none transition-opacity hover:opacity-85 focus-visible:ring-3 focus-visible:ring-ring/40"
            aria-label="LIM Digital - Beranda"
          >
            <Image
              src="/logo_lim.svg"
              alt="Logo Lembaga Ittihadul Muballighin"
              width={40}
              height={44}
              unoptimized
              loading="eager"
              className="rounded-md dark:brightness-0 dark:invert"
            />
            <div className="hidden flex-col sm:flex">
              <span className="text-sm text-muted-foreground">Lembaga</span>
              <span className="text-base font-semibold tracking-tight text-primary-text">
                Ittihadul Muballighin
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navigasi utama"
          >
            {navigationItems.map((item) => {
              const isActive = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium tracking-wide uppercase outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/40",
                    isActive
                      ? "text-primary-text"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="public-nav-active"
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-border bg-primary/10 ring-1 ring-primary/15"
                      transition={enterTransition(MOTION.staggerChildren)}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle className="rounded-full" />
            <Link
              href="/login"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-full px-5",
              )}
            >
              Masuk
            </Link>
          </div>

          <PublicFullscreenMenu />
        </div>
      </div>
    </header>
  );
}
