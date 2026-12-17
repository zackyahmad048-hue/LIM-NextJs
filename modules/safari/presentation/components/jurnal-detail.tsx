// modules/safari/presentation/components/jurnal-detail.tsx
// Detail jurnal (baca saja) untukDelegasi/panitia; pengelola punya tombol Perbaiki.
import Link from 'next/link'
import { JURNAL_SECTIONS, nilaiJurnalField } from '@/modules/safari/domain/jurnal-safari.fields'
import type { JurnalSafariRecord } from '@/modules/safari/domain/jurnal-safari.repository'

export function JurnalDetail({
  row,
  canEdit,
}: {
  row: JurnalSafariRecord
  canEdit?: boolean
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-medium">
          Jurnal {new Date(row.tanggal).toLocaleDateString('id-ID')}
        </h2>
        <span className="inline-flex items-center gap-3">
          {canEdit && (
            <Link
              href={`/dashboard/safari/jurnal?edit=${row.id}`}
              className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted"
            >
              Perbaiki
            </Link>
          )}
          <Link href="/dashboard/safari/jurnal" className="text-sm text-primary hover:underline">
            Tutup
          </Link>
        </span>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2">
        {JURNAL_SECTIONS.flatMap((section) =>
          section.fields.map((field) => (
            <div key={field.name}>
              <dt className="text-xs text-muted-foreground">{field.label}</dt>
              <dd className="text-sm">
                {nilaiJurnalField(row as unknown as Record<string, unknown>, field)}
              </dd>
            </div>
          )),
        )}
      </dl>
    </div>
  )
}
