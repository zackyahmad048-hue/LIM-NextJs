import { cn } from "cn"

export interface DataTableColumn<T> {
  key: string
  header: string
  /** Nilai sel untuk versi tabel dan versi kartu. */
  render: (row: T) => React.ReactNode
  /** True = kolom ikut tampil di kartu layar sempit. */
  mobile?: boolean
  className?: string
}

/**
 * Tabel presentational untuk data satu halaman dari server.
 *
 * Bukan pengalih `ReuiDataTable`: komponen itu memegang semua baris di klien dan
 * memaginasikan di browser, sementara halaman di repo ini memaginasikan server
 * dengan `count()`. Komponen ini hanya merender baris yang sudah diambil.
 *
 * Layar 768px ke atas: tabel. Di bawahnya: kartu bertumpuk dari data baris yang
 * sama, supaya tidak ada scroll horizontal di layar sempit.
 */
export function DataTable<T>({
  columns,
  rows,
  getKey,
  emptyState,
  className,
}: {
  columns: DataTableColumn<T>[]
  rows: T[]
  getKey: (row: T) => string
  /** Ditampilkan saat `rows` kosong. */
  emptyState?: React.ReactNode
  className?: string
}) {
  if (rows.length === 0) {
    return <div className={className}>{emptyState}</div>
  }

  const kolomMobile = columns.filter((c) => c.mobile)
  const pakaiSemua = kolomMobile.length === 0

  return (
    <div className={cn("space-y-3", className)} data-slot="data-table">
      <div className="hidden overflow-x-auto rounded-lg border md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={cn("p-3 font-medium", c.className)}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={getKey(row)} className="border-t align-top">
                {columns.map((c) => (
                  <td key={c.key} className={cn("p-3", c.className)}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden">
        {rows.map((row) => (
          <li key={getKey(row)} className="rounded-lg border p-4">
            <dl className="space-y-2">
              {columns
                .filter((c) => pakaiSemua || c.mobile)
                .map((c) => (
                  <div key={c.key} className="grid grid-cols-3 gap-2">
                    <dt className="text-xs text-muted-foreground">{c.header}</dt>
                    <dd className="col-span-2 text-sm">{c.render(row)}</dd>
                  </div>
                ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
