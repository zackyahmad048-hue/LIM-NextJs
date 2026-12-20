'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { ReviewPermohonanDialog } from './review-permohonan-dialog'

export type PermohonanTableRow = {
  id: string
  namaLembaga: string
  wilayah: string
  jumlah: number
  keahlian: string
  tanggal: string
}

export function PermohonanTable({ rows }: { rows: PermohonanTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, PermohonanTableRow>[] = [
    { accessorKey: 'namaLembaga', header: 'Lembaga', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'wilayah', header: 'Wilayah' },
    { accessorKey: 'jumlah', header: 'Jumlah GB', meta: { mobileLabel: 'Jumlah GB' } satisfies MobileColumnMeta },
    { accessorKey: 'keahlian', header: 'Keahlian', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'tanggal', header: 'Tanggal' },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => <ReviewPermohonanDialog permohonanId={row.original.id} namaLembaga={row.original.namaLembaga} />,
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
