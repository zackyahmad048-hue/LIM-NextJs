'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures, type MobileColumnMeta } from '@/components/data/reui-data-table'
import { LaporanStatusActions } from './laporan-status-actions'
import type { JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'

export type LaporanTableRow = {
  id: string
  periode: string
  panitiaLabel: string
  status: 'DRAFT' | 'DIKIRIM'
  statusLabel: string
  diperbarui: string
  detailHref: string
  editHref?: string
  canKirim: boolean
  canHapusDraft: boolean
  canHapusTerkirim: boolean
}

export function LaporanTable({ rows, jenis }: { rows: LaporanTableRow[]; jenis: JenisLaporanSafari }) {
  const columns: ColumnDef<DataGridFeatures, LaporanTableRow>[] = [
    { accessorKey: 'periode', header: 'Periode', meta: { mobileRole: 'title' } satisfies MobileColumnMeta },
    { accessorKey: 'panitiaLabel', header: 'Panitia' },
    { accessorKey: 'statusLabel', header: 'Status' },
    { accessorKey: 'diperbarui', header: 'Diperbarui' },
    {
      id: 'actions',
      header: 'Aksi',
      meta: { mobileRole: 'actions' } satisfies MobileColumnMeta,
      cell: ({ row }) => {
        const r = row.original
        return (
          <span className="inline-flex flex-wrap items-center gap-2">
            <Link href={r.detailHref} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Lihat</Link>
            {r.editHref ? <Link href={r.editHref} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Ubah</Link> : null}
            <LaporanStatusActions jenis={jenis} id={r.id} status={r.status} canKirim={r.canKirim} canHapusDraft={r.canHapusDraft} canHapusTerkirim={r.canHapusTerkirim} />
          </span>
        )
      },
    },
  ]
  return <ReuiDataTable columns={columns} data={rows} showSearch={false} showPagination={false} />
}
