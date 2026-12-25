'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { PanitiaStatusActions } from './panitia-status-actions'

export type PanitiaTableRow = {
  id: string
  kodeIndeks: string
  nama: string
  unitName: string
  tingkat: string
  status: 'aktif' | 'nonaktif'
  canManage: boolean
  editHref?: string
}

export function PanitiaTable({ rows }: { rows: PanitiaTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, PanitiaTableRow>[] = [
    { accessorKey: 'nama', header: 'Nama', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'kodeIndeks', header: 'Kode Indeks' },
    { accessorKey: 'unitName', header: 'Unit' },
    { accessorKey: 'tingkat', header: 'Tingkat' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const aktif = row.original.status === 'aktif'
        return <span className={aktif ? 'inline-flex rounded-full bg-success/15 px-2.5 py-0.5 text-sm font-medium text-success' : 'inline-flex rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground'}>{aktif ? 'Aktif' : 'Nonaktif'}</span>
      },
    },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => {
        const r = row.original
        if (!r.canManage) return <span className="text-sm text-muted-foreground">—</span>
        return (
          <div className="flex flex-wrap items-center gap-2">
            {r.editHref ? <Link href={r.editHref} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Ubah</Link> : null}
            <PanitiaStatusActions panitiaId={r.id} status={r.status} />
          </div>
        )
      },
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
