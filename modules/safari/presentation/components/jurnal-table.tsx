// modules/safari/presentation/components/jurnal-table.tsx
// Tabel semua isian jurnal (satu kolom per field rancangan Owner).
'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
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
  const columns: ColumnDef<DataGridFeatures, JurnalListRow>[] = [
    {
      id: 'delegasiNama',
      header: 'Delegasi',
      accessorFn: (row) => row.delegasiNama,
      meta: { mobileRole: 'title' } satisfies MobileColumnMeta,
    },
    {
      id: 'tanggal',
      header: 'Tanggal',
      accessorFn: (row) => new Date(row.tanggal).toLocaleDateString('id-ID'),
    },
    ...kolom.map((field) => ({
      id: field.name,
      header: field.label,
      accessorFn: (row: JurnalListRow) => formatNilaiJurnal(row as unknown as Record<string, unknown>, field),
      meta: { mobileHidden: true } satisfies MobileColumnMeta,
    })),
    ...(aksi
      ? [{
          id: 'actions',
          header: 'Aksi',
          cell: ({ row }: { row: { original: JurnalListRow } }) => aksi(row.original),
          meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
        } as ColumnDef<DataGridFeatures, JurnalListRow>]
      : []),
  ]

  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
