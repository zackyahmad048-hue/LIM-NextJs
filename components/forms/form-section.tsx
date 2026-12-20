import { cn } from "cn"

/** Satu baris legends yang sama di semua form (keputusan D11). */
export const LEGEND_WAJIB = "Yang bertanda * wajib diisi."

/**
 * Judul seksi form + satu baris bantuan.
 *
 * Separator antar seksi dipasang oleh halaman, bukan di dalam komponen ini:
 * urutan pemisah harus mengikuti susunan seksi di halaman, dan sebuah seksi
 * kadang berdiri sendiri tanpa seksi sesudahnya.
 */
export function FormSection({
  title,
  help,
  className,
  children,
}: {
  title: string
  /** Satu baris penjelasan apa yang diisi. Tidak mengulang judul. */
  help?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn("space-y-4", className)} data-slot="form-section">
      <div className="space-y-1">
        <h3 className="text-base font-semibold">{title}</h3>
        {help ? <p className="text-sm text-muted-foreground">{help}</p> : null}
      </div>
      {children}
    </section>
  )
}
