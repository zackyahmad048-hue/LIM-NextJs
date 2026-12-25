'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { ResetSandiDelegasiButton } from '@/modules/safari/presentation/components/reset-sandi-delegasi-button'
import { softDeleteDelegasiAction } from '@/modules/safari/presentation/actions/soft-delete-delegasi.action'

export type DelegasiTableRow = {
  id: string
  namaLengkap: string
  emailAkun: string
  noHp: string
  panitiaLabel: string
  asalDaerah: string
  jenisPondokLabel: string
  kamar: string
  kelas: string
  bagian: string
  statusDelegasi: string
  statusAkun: 'aktif' | 'nonaktif'
  dibuatPada: string
  canManage: boolean
  ubahHref: string
}

export function DelegasiTable({ rows }: { rows: DelegasiTableRow[] }) {
  const columns: ColumnDef<DataGridFeatures, DelegasiTableRow>[] = [
    { accessorKey: 'namaLengkap', header: 'Nama', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'emailAkun', header: 'Email akun' },
    { accessorKey: 'noHp', header: 'No HP' },
    { accessorKey: 'panitiaLabel', header: 'Panitia', meta: { mobileLabel: 'Panitia' } satisfies MobileColumnMeta },
    { accessorKey: 'asalDaerah', header: 'Asal daerah' },
    { accessorKey: 'jenisPondokLabel', header: 'Jenis pondok', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'kamar', header: 'Kamar', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'kelas', header: 'Kelas', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'bagian', header: 'Bagian', meta: { mobileHidden: true } satisfies MobileColumnMeta },
    { accessorKey: 'statusDelegasi', header: 'Status' },
    {
      accessorKey: 'statusAkun',
      header: 'Status akun',
      cell: ({ row }) => {
        const aktif = row.original.statusAkun === 'aktif'
        return (
          <span className={aktif ? 'inline-flex rounded-full bg-success/15 px-2.5 py-0.5 text-sm font-medium text-success' : 'inline-flex rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground'}>
            {aktif ? 'Aktif' : 'Nonaktif'}
          </span>
        )
      },
    },
    { accessorKey: 'dibuatPada', header: 'Dibuat pada', meta: { mobileLabel: 'Dibuat' } satisfies MobileColumnMeta },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => {
        const d = row.original
        if (!d.canManage) return <span className="text-sm text-muted-foreground">—</span>
        return (
          <span className="inline-flex flex-wrap items-center gap-2">
            <Link href={d.ubahHref} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Ubah</Link>
            <ResetSandiDelegasiButton delegasiId={d.id} />
            <ConfirmActionForm
              action={softDeleteDelegasiAction}
              label="Hapus"
              confirmMessage="Hapus delegasi ini? Data disembunyikan (soft delete)."
              buttonClassName="inline-flex min-h-11 items-center rounded-xl border border-transparent bg-transparent px-3 text-sm text-destructive hover:bg-muted disabled:opacity-50"
              fields={{ id: d.id }}
            />
          </span>
        )
      },
    },
  ]

  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
