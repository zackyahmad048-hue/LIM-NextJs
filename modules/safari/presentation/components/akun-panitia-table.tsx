'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { unlinkUserPanitiaAction } from '@/modules/safari/presentation/actions/unlink-user-panitia.action'

export type AkunPanitiaTableRow = {
  id: string
  userId: string
  userLabel: string
  panitiaLabel: string
  dibuat: string
}

export function AkunPanitiaTable({ rows }: { rows: AkunPanitiaTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, AkunPanitiaTableRow>[] = [
    { accessorKey: 'userLabel', header: 'User ID', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'panitiaLabel', header: 'Panitia' },
    { accessorKey: 'dibuat', header: 'Dibuat' },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => (
        <ConfirmActionForm
          action={unlinkUserPanitiaAction}
          label="Lepas"
          confirmMessage="Lepas tautan akun ini dari panitia?"
          buttonClassName="inline-flex min-h-11 items-center rounded-xl border border-transparent bg-transparent px-3 text-sm text-destructive hover:bg-muted disabled:opacity-50"
          fields={{ userId: row.original.userId }}
        />
      ),
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
