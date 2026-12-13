'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures } from '@/components/data/reui-data-table'

export type DelegasiSafariItem = {
  id: string
  delegasi: string
  safariDaerah: string
  asal: string
  pondok: string
  kamar: string
  titikMukim: string
  titikDakwah: string
  mediator: string
}

const columns: ColumnDef<DataGridFeatures, DelegasiSafariItem>[] = [
  { accessorKey: 'delegasi', header: 'Delegasi' },
  { accessorKey: 'safariDaerah', header: 'Safari Daerah' },
  { accessorKey: 'asal', header: 'Asal Daerah' },
  { accessorKey: 'pondok', header: 'Pondok' },
  { accessorKey: 'kamar', header: 'Kamar' },
  { accessorKey: 'titikMukim', header: 'Titik Mukim' },
  { accessorKey: 'titikDakwah', header: 'Titik Dakwah' },
  { accessorKey: 'mediator', header: 'Mediator' },
  {
    id: 'aksi',
    header: 'Aksi',
    enableSorting: false,
    enableHiding: false,
    cell: () => (
      <span className="inline-flex gap-3 whitespace-nowrap">
        <Link href="/dashboard/fresh/jurnal" className="underline">Jurnal</Link>
        <Link href="/dashboard/fresh/laporan" className="underline">Laporan</Link>
      </span>
    ),
  },
]

export function DelegasiSafariTable({ items }: { items: DelegasiSafariItem[] }) {
  return <ReuiDataTable columns={columns} data={items} searchPlaceholder="Cari delegasi, daerah, atau titik..." />
}
