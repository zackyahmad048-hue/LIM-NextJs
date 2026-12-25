// modules/safari/presentation/components/jurnal-roster.tsx
// Roster pengisian jurnal: baris = delegasi aktif, kolom = tanggal Ramadan.
// Sel "Sudah" membuka jurnal, "Belum" berarti belum mengisi.
import Link from 'next/link'
import type { JurnalRosterRow } from '@/modules/safari/domain/jurnal-safari.repository'

export function JurnalRoster({
  rows,
  tanggal,
}: {
  rows: JurnalRosterRow[]
  tanggal: Date[]
}) {
  if (rows.length === 0 || tanggal.length === 0) return null
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="sticky left-0 z-10 bg-muted/50 p-3">Delegasi</th>
              {tanggal.map((t) => (
                <th key={t.toISOString()} className="p-3 whitespace-nowrap">
                  {t.toISOString().slice(8, 10)}/{t.toISOString().slice(5, 7)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.delegasiId} className="border-t">
                <td className="sticky left-0 z-10 bg-background p-3 whitespace-nowrap">{row.namaLengkap}</td>
                {tanggal.map((t) => {
                  const key = t.toISOString().slice(0, 10)
                  const jurnalId = row.jurnal[key]
                  return (
                    <td key={key} className="p-3 text-center">
                      {jurnalId ? (
                        <Link
                          href={`/dashboard/safari/jurnal?jurnal=${jurnalId}`}
                          className="inline-flex min-h-11 items-center justify-center rounded-xl px-2 text-sm text-primary-text hover:bg-muted"
                        >
                          Sudah
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">Belum</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground md:hidden">Geser ke samping untuk melihat tanggal lain.</p>
    </div>
  )
}
