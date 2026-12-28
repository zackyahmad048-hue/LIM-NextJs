// src/components/layout/public-fullscreen-menu.tsx
// Full-screen mobile navigation menu using @base-ui/react/dialog
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/widgets/theme-toggle";
import { MOTION, staggerContainerVariants } from "@/components/motion/motion-tokens";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

const MENU_MOTION_DURATION = 0.3;
const MENU_MOTION_EASE = "easeInOut" as const;
const MENU_STAGGER_CHILDREN = 0.03;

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

export function PublicFullscreenMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Close on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Close on resize to >= 768px (md breakpoint)
  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setOpen(false);
      }
    };
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  // Track if menu was opened
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
    }
  }, [open]);

  // Focus back to trigger ONLY after menu was opened then closed
  useEffect(() => {
    if (!open && wasOpenRef.current && triggerRef.current) {
      triggerRef.current.focus();
      wasOpenRef.current = false;
    }
  }, [open]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      {/* Trigger button - render as plain button to avoid nesting */}
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "h-11 w-11 rounded-full motion-safe:transition-none lg:hidden"
        )}
      >
        <Menu className="h-5 w-5" />
      </button>

      <DialogPrimitive.Portal keepMounted={true}>
        <DialogPrimitive.Popup
          initialFocus={firstLinkRef}
          className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain bg-background pb-[env(safe-area-inset-bottom)] pr-[max(env(safe-area-inset-right),0px)] pl-[env(safe-area-inset-left)] pt-[env(safe-area-inset-top)]"
        >
          {/* Dialog Title for accessibility: di luar blok {open && ...} agar
              terpasang sejak popup di-mount (keepMounted) dan terhubung ke aria-labelledby. */}
          <DialogPrimitive.Title className="sr-only">Menu navigasi</DialogPrimitive.Title>
          <AnimatePresence mode="wait">
            {open && (
              <motion.div
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%', transition: { duration: MENU_MOTION_DURATION, ease: MENU_MOTION_EASE } }}
                transition={{ duration: MENU_MOTION_DURATION, ease: MENU_MOTION_EASE }}
                className="flex flex-col"
              >
                {/* Header with logo, title, and close */}
                <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                  <span className="flex items-center gap-3">
                    <Image
                      src="/logo_lim.svg"
                      alt="Logo Lembaga Ittihadul Muballighin"
                      width={36}
                      height={40}
                      unoptimized
                      className="rounded-md dark:brightness-0 dark:invert"
                    />
                    <span className="text-base font-semibold">Menu</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <ThemeToggle className="rounded-full" />
                    <button
                      type="button"
                      aria-label="Tutup menu"
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "h-11 w-11 rounded-full"
                      )}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Navigation items */}
                <nav
                  className="flex flex-col gap-1 p-4"
                  aria-label="Navigasi mobile"
                >
                  <motion.div
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={staggerContainerVariants(MOTION.delayChildren, MENU_STAGGER_CHILDREN)}
                  >
                    {navigationItems.map((item, itemIndex) => {
                      const isActive = isActivePath(pathname, item.href);
                      return (
                        <motion.div
                          key={item.href}
                          variants={{
                            hidden: { opacity: 0, y: MOTION.enterY },
                            show: {
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: MENU_MOTION_DURATION,
                                ease: MENU_MOTION_EASE,
                              },
                            },
                          }}
                        >
                          <Link
                            ref={itemIndex === 0 ? firstLinkRef : undefined}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "flex items-center rounded-lg px-4 min-h-12 text-lg font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                              isActive
                                ? "bg-primary/10 text-primary-text"
                                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                            )}
                            aria-current={isActive ? "page" : undefined}
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </nav>

                {/* Login button */}
                <motion.div
                  initial={{ opacity: 0, y: MOTION.enterY }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: MENU_MOTION_DURATION,
                    ease: MENU_MOTION_EASE,
                  }}
                >
                  <div className="border-t border-border/70 p-4 pt-3">
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className={cn(buttonVariants({ size: "lg" }), "w-full rounded-xl min-h-12 text-base")}
                    >
                      Masuk
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}