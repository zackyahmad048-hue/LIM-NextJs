import { cn } from "cn"

const OPSI = [
  { value: "true", label: "Ya" },
  { value: "false", label: "Tidak" },
] as const

/**
 * Pertanyaan ya/tidak sebagai sepasang tombol pilihan, pengganti checkbox polos.
 *
 * Tidak ada nilai bawaan tersembunyi: saat buat baru belum ada yang terpilih, jadi
 * "tidak" yang dikirim pengguna benar-benar pilihannya, bukan checkbox yang
 * terlewat. Nilai yang dikirim "true"/"false" cocok dengan pemetaan action yang
 * sudah ada (`raw[f] === 'on' || raw[f] === 'true'`), jadi action tidak berubah.
 *
 * Terkendalikan: nilai datang dari state form pemakai, jadi pilihan tidak hilang
 * saat React Server Action mengembalikan isian setelah validasi gagal.
 * Menampilkan isian rinciannya saat "Ya" juga tugas form pemakai (lihat
 * `dependsOn` di definisi field), bukan komponen ini.
 */
export function YaTidakField({
  name,
  label,
  help,
  required = true,
  value,
  onValueChange,
  className,
}: {
  name: string
  label: string
  help?: string
  required?: boolean
  /** Nilai sekarang. `undefined` = belum ada yang terpilih. */
  value?: boolean
  onValueChange?: (value: boolean) => void
  className?: string
}) {
  const labelId = `${name}-label`
  return (
    <div className={cn("space-y-2", className)} data-slot="ya-tidak-field">
      <p className="text-sm" id={labelId}>
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </p>
      {help ? <p className="text-xs text-muted-foreground">{help}</p> : null}
      <div
        className="inline-flex w-full overflow-hidden rounded-md border sm:w-auto"
        role="group"
        aria-labelledby={labelId}
      >
        {OPSI.map((opsi, index) => (
          <label
            key={opsi.value}
            className={cn(
              "relative flex-1 sm:flex-none",
              index > 0 && "border-l",
            )}
          >
            <input
              type="radio"
              name={name}
              value={opsi.value}
              required={required}
              checked={value === (opsi.value === "true")}
              onChange={() => onValueChange?.(opsi.value === "true")}
              className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
            />
            <span
              className={cn(
                "pointer-events-none flex min-h-11 w-full items-center justify-center px-5 text-sm font-medium transition-colors sm:min-w-24",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-inset",
                "peer-checked:bg-primary peer-checked:text-primary-foreground",
              )}
            >
              {opsi.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
