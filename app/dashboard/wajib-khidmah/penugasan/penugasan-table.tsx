'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'

export type PenugasanTableRow = {
  id: string
  guruBantu: string
  lembaga: string
  status: string
}

export function PenugasanTable({ rows }: { rows: PenugasanTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, PenugasanTableRow>[] = [
    { accessorKey: 'guruBantu', header: 'Guru Bantu', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'lembaga', header: 'Lembaga' },
    { accessorKey: 'status', header: 'Status' },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => (
        <span className="inline-flex flex-wrap items-center gap-2">
          <Link href={`/dashboard/wajib-khidmah/laporan/absensi/${row.original.id}`} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Absensi Harian</Link>
          <Link href={`/dashboard/wajib-khidmah/laporan/rekap/${row.original.id}`} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-muted-foreground hover:bg-muted">Rekap Bulanan</Link>
        </span>
      ),
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
