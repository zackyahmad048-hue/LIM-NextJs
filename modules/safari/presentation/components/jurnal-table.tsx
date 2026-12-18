// modules/safari/presentation/components/jurnal-table.tsx
// Tabel semua isian jurnal (satu kolom per field rancangan Owner).
import { JURNAL_SECTIONS } from '@/modules/safari/domain/jurnal-safari.fields'
import { formatNilaiJurnal } from '@/modules/safari/presentation/format-nilai'
import type { JurnalListRow } from '@/modules/safari/domain/jurnal-safari.repository'

export function JurnalTable({
  rows,
  aksi,
}: {
  rows: JurnalListRow[]
  aksi?: (row: JurnalListRow) => React.ReactNode
}) {
  const kolom = JURNAL_SECTIONS.flatMap((section) => section.fields)
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-left">
          <tr>
            <th className="p-3">Tanggal</th>
            <th className="p-3">Delegasi</th>
            {kolom.map((field) => (
              <th key={field.name} className="p-3 whitespace-nowrap">
                {field.label}
              </th>
            ))}
            {aksi && <th className="p-3">Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t align-top">
              <td className="p-3 whitespace-nowrap">{new Date(row.tanggal).toLocaleDateString('id-ID')}</td>
              <td className="p-3 whitespace-nowrap">{row.delegasiNama}</td>
              {kolom.map((field) => (
                <td key={field.name} className="p-3 max-w-xs">
                  {formatNilaiJurnal(row as unknown as Record<string, unknown>, field)}
                </td>
              ))}
              {aksi && <td className="p-3">{aksi(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
