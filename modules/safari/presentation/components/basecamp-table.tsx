'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { softDeleteBasecampAction } from '@/modules/safari/presentation/actions/soft-delete-basecamp.action'

export type BasecampTableRow = {
  id: string
  nama: string
  panitiaLabel: string
  wilayah: string
  kapasitas: string
  penanggungJawab: string
  status: string
  canManage: boolean
}

export function BasecampTable({ rows }: { rows: BasecampTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, BasecampTableRow>[] = [
    { accessorKey: 'nama', header: 'Nama', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'panitiaLabel', header: 'Panitia' },
    { accessorKey: 'wilayah', header: 'Wilayah' },
    { accessorKey: 'kapasitas', header: 'Kapasitas', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'penanggungJawab', header: 'Penanggung Jawab', meta: { mobileLabel: 'PJ' } satisfies MobileColumnMeta },
    { accessorKey: 'status', header: 'Status' },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => {
        const b = row.original
        if (!b.canManage) return <span className="text-sm text-muted-foreground">—</span>
        return (
          <span className="inline-flex flex-wrap items-center gap-2">
            <Link href={`/dashboard/safari/delegasi?tab=basecamp&edit=${b.id}`} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Ubah</Link>
            <ConfirmActionForm
              action={softDeleteBasecampAction}
              label="Hapus"
              confirmMessage="Hapus basecamp ini? Data disembunyikan (soft delete)."
              buttonClassName="inline-flex min-h-11 items-center rounded-xl border border-transparent bg-transparent px-3 text-sm text-destructive hover:bg-muted disabled:opacity-50"
              fields={{ id: b.id }}
            />
          </span>
        )
      },
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
