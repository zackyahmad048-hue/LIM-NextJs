'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { StatusBadge } from '@/components/data/status-badge'
import { letterStatusVariant } from '@/modules/letter/presentation/letter-status-variant'

export type LetterTableRow = {
  id: string
  nomorSurat: string
  perihal: string
  status: string
  dibuat: string
}

export function LettersTable({ rows }: { rows: LetterTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, LetterTableRow>[] = [
    { accessorKey: 'perihal', header: 'Perihal', meta: { mobileRole: 'title' } satisfies MobileColumnMeta, cell: ({ row }) => <Link className="underline" href={`/dashboard/letters/${row.original.id}`}>{row.original.perihal}</Link> },
    { accessorKey: 'nomorSurat', header: 'Nomor' },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge label={row.original.status} variant={letterStatusVariant[row.original.status] ?? 'neutral'} /> },
    { accessorKey: 'dibuat', header: 'Dibuat' },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
