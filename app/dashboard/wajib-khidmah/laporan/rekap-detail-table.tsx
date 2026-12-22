'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import type { StatusAbsensi } from '@/modules/wajib-khidmah/domain/absensi.types'

export type DetailRow = {
  id: string
  tanggal: string
  hari: string
  status: StatusAbsensi
  jumlahJamaah: number | null
}

const statusColors: Record<StatusAbsensi, string> = {
  HADIR: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  IZIN: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  SICK: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  ALFA: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  REMUKAN: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

export function RekapDetailTable({ rows }: { rows: DetailRow[] }) {
  const columns: ColumnDef<DataGridFeatures, DetailRow>[] = [
    {
      accessorFn: (row) => `${row.hari}, ${row.tanggal}`,
      header: 'Hari',
      cell: ({ row }) => (
        <span className="whitespace-nowrap">{`${row.original.hari}, ${row.original.tanggal}`}</span>
      ),
      meta: { mobileRole: 'title' as const } satisfies MobileColumnMeta,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`px-2 py-0.5 rounded-full text-sm font-medium ${statusColors[row.original.status]}`}>
          {row.original.status}
        </span>
      ),
      meta: { mobileHidden: false } satisfies MobileColumnMeta,
    },
    {
      accessorKey: 'jumlahJamaah',
      header: 'Jamaah',
      cell: ({ row }) => <span className="text-right">{row.original.jumlahJamaah ?? '-'}</span>,
      meta: { mobileHidden: false } satisfies MobileColumnMeta,
    },
  ]

  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}