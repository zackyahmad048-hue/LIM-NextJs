'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'

export type JadwalTableRow = {
  id: string
  tanggal: string
  subuh: string
  terbit: string
  dzuhur: string
  ashar: string
  maghrib: string
  isya: string
}

export function JadwalTable({ rows }: { rows: JadwalTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, JadwalTableRow>[] = [
    { accessorKey: 'tanggal', header: 'Tanggal', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'subuh', header: 'Subuh' },
    { accessorKey: 'terbit', header: 'Terbit', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'dzuhur', header: 'Dzuhur' },
    { accessorKey: 'ashar', header: 'Ashar' },
    { accessorKey: 'maghrib', header: 'Maghrib' },
    { accessorKey: 'isya', header: 'Isya' },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
