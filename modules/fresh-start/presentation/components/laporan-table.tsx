'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data/data-table'
import { Badge } from '@/components/ui/badge'
import type { LaporanRow } from '@/modules/fresh-start/application/laporan-service'
import type { FieldDef } from '@/modules/fresh-start/domain/laporan.schema'

type LaporanTableProps = {
  rows: LaporanRow[]
  fields: FieldDef[]
  nomor: number
}

export function LaporanTable({ rows, fields, nomor }: LaporanTableProps) {
  const columns: ColumnDef<LaporanRow, unknown>[] = [
    {
      id: 'panitia',
      header: 'Panitia',
      accessorFn: (row) => `${row.panitiaSafariDaerah.kodeIndeks} · ${row.panitiaSafariDaerah.nama}`,
      cell: ({ row }) => (
        <span className="whitespace-nowrap">
          {row.original.panitiaSafariDaerah.kodeIndeks} · {row.original.panitiaSafariDaerah.nama}
        </span>
      ),
    },
    { id: 'periode', header: 'Periode', accessorKey: 'periode' },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.status === 'DITERIMA'
              ? 'default'
              : row.original.status === 'DITOLAK'
                ? 'destructive'
                : row.original.status === 'DIKIRIM'
                  ? 'outline'
                  : 'secondary'
          }
        >
          {row.original.status}
        </Badge>
      ),
    },
    ...fields.map(
      (field): ColumnDef<LaporanRow, unknown> => ({
        id: field.name,
        header: field.label,
        accessorFn: (row) => row.nilai[field.name] ?? '',
        cell: ({ row }) => <span className="block max-w-xs break-words">{row.original.nilai[field.name] ?? '-'}</span>,
      }),
    ),
    {
      id: 'aksi',
      header: 'Aksi',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Link
          href={`/dashboard/fresh/laporan/${nomor}/${encodeURIComponent(row.original.periode)}?panitia=${row.original.panitiaSafariDaerah.id}`}
          className="whitespace-nowrap underline"
        >
          Review
        </Link>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={rows}
      searchPlaceholder="Cari panitia, periode, atau isi laporan..."
      filters={[
        {
          columnId: 'status',
          label: 'Status',
          options: [
            { value: 'DRAFT', label: 'Draft' },
            { value: 'DIKIRIM', label: 'Dikirim' },
            { value: 'DITERIMA', label: 'Diterima' },
            { value: 'DITOLAK', label: 'Ditolak' },
          ],
        },
      ]}
    />
  )
}
