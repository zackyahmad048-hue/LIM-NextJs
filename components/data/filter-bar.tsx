"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

/**
 * Baris filter untuk daftar berpagination server.
 *
 * Satu set kontrol dirender sekali, jadi tidak ada nama input ganda saat dikirim.
 * Di layar sempit kontrolnya tersembunyi di balik tombol "Filter" yang membuka
 * panel menempel bawah; di layar lebar panelnya selalu tampil satu baris.
 *
 * Pemakai membungkusnya dengan `<form method="get">` sendiri supaya filter masuk
 * URL dan bisa dibagikan; komponen ini hanya mengatur tata letak dan tombol.
 */
export function FilterBar({
  children,
  className,
  panelClassName,
}: {
  children: React.ReactNode
  className?: string
  panelClassName?: string
}) {
  const [terbuka, setTerbuka] = useState(false)

  return (
    <div className={cn("space-y-3", className)} data-slot="filter-bar">
      <div className="flex items-center justify-between gap-2 md:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-expanded={terbuka}
          aria-controls="filter-bar-panel"
          onClick={() => setTerbuka((v) => !v)}
        >
          {terbuka ? "Tutup filter" : "Filter"}
        </Button>
      </div>

      <div
        id="filter-bar-panel"
        className={cn(
          // Layar sempit: panel menempel bawah saat dibuka.
          "grid gap-3 rounded-t-2xl border bg-background p-4 shadow-xl",
          terbuka
            ? "fixed inset-x-0 bottom-0 z-50 max-h-[80dvh] overflow-y-auto"
            : "hidden",
          // Layar lebar: selalu tampil inline, tanpa panel.
          "md:static md:z-auto md:max-h-none md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:grid",
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  )
}
