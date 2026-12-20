"use client"

import { useState } from "react"
import { X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export type ActiveFilterChip = {
  key: string
  label: string
  removeHref: string
}

/**
 * Baris filter untuk daftar berpagination server.
 *
 * Satu set kontrol dirender sekali (tanpa nama input ganda).
 * Di mobile panel tampil sebagai bottom sheet; di desktop inline.
 * Form pemakai tetap `method="get"`.
 */
export function FilterBar({
  children,
  className,
  panelClassName,
  activeCount = 0,
  activeFilters = [],
  resetHref,
  /** Konten pencarian yang tetap tampil di luar sheet mobile (opsional). */
  leading,
}: {
  children: React.ReactNode
  className?: string
  panelClassName?: string
  activeCount?: number
  activeFilters?: ActiveFilterChip[]
  resetHref?: string
  leading?: React.ReactNode
}) {
  const [terbuka, setTerbuka] = useState(false)
  const label = activeCount > 0 ? `Filter (${activeCount})` : "Filter"

  return (
    <div className={cn("space-y-3", className)} data-slot="filter-bar">
      <div className="flex flex-wrap items-center gap-2 md:hidden">
        {leading ? <div className="min-w-0 flex-1">{leading}</div> : null}
        <Button
          type="button"
          variant="outline"
          aria-expanded={terbuka}
          aria-controls="filter-bar-panel"
          onClick={() => setTerbuka((v) => !v)}
          className={leading ? "shrink-0" : undefined}
        >
          {terbuka ? "Tutup filter" : label}
        </Button>
        {activeFilters.length > 0 && resetHref ? (
          <Link href={resetHref} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-muted-foreground hover:bg-muted">
            Reset
          </Link>
        ) : null}
      </div>

      {activeFilters.length > 0 ? (
        <div className="flex flex-wrap gap-2 md:hidden" aria-label="Filter aktif">
          {activeFilters.map((f) => (
            <Link
              key={f.key}
              href={f.removeHref}
              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border bg-muted px-3 text-sm"
            >
              <span>{f.label}</span>
              <X aria-hidden="true" className="size-3.5" />
              <span className="sr-only">Hapus filter {f.label}</span>
            </Link>
          ))}
        </div>
      ) : null}

      {/* overlay mobile */}
      {terbuka ? (
        <button type="button" className="fixed inset-0 z-40 bg-black/30 md:hidden" aria-label="Tutup filter" onClick={() => setTerbuka(false)} />
      ) : null}

      <div
        id="filter-bar-panel"
        className={cn(
          // Mobile: bottom sheet saat dibuka.
          "grid gap-3 rounded-t-2xl border bg-background p-4 shadow-xl",
          terbuka
            ? "fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto pb-[calc(1rem+env(safe-area-inset-bottom))]"
            : "hidden",
          // Desktop: selalu tampil inline.
          "md:static md:z-auto md:max-h-none md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pb-0 md:shadow-none md:grid",
          panelClassName,
        )}
      >
        {terbuka ? (
          <div className="md:hidden">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-muted" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-base font-semibold">Filter</p>
              <Button type="button" variant="ghost" onClick={() => setTerbuka(false)}>Tutup</Button>
            </div>
          </div>
        ) : null}
        <div className="grid gap-4 md:contents">{children}</div>
        {terbuka ? (
          <div className="mt-2 flex flex-col gap-2 md:hidden">
            <Button type="submit" className="w-full">Terapkan filter</Button>
            {resetHref ? (
              <Link href={resetHref} className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border px-4 text-sm hover:bg-muted">
                Reset
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
