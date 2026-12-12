'use client'

import Link from 'next/link'
import type { ColumnDef } from '@tanstack/react-table'
import { DataTable, type GridFeatures } from '@/components/data/data-table'
import { Badge } from '@/components/ui/badge'
import type { LaporanRow } from '@/modules/fresh-start/application/laporan-service'
import type { FieldDef } from '@/modules/fresh-start/domain/laporan.schema'

type LaporanTableProps = {
  rows: LaporanRow[]
  fields: FieldDef[]
  nomor: number
}

const STATUS_LABEL: Record<LaporanRow['status'], string> = {
  DRAFT: 'Draft',
  DIKIRIM: 'Dikirim',
  DITERIMA: 'Diterima',
  DITOLAK: 'Ditolak',
}

const STATUS_VARIANT: Record<LaporanRow['status'], 'secondary' | 'default' | 'outline' | 'destructive'> = {
  DRAFT: 'secondary',
  DIKIRIM: 'default',
  DITERIMA: 'outline',
  DITOLAK: 'destructive',
}

const formatNilai = (v: string | number | null | undefined) =>
  typeof v === 'number' ? new Intl.NumberFormat('id-ID').format(v) : (v ?? '-')

export function LaporanTable({ rows, fields, nomor }: LaporanTableProps) {
  const columns: ColumnDef<GridFeatures, LaporanRow>[] = [
    {
      id: 'panitia',
      header: 'Panitia',
      accessorFn: (row) => `${row.panitiaSafariDaerah.kodeIndeks} · ${row.panitiaSafariDaerah.nama}`,
      cell: ({ row }) => {
        const label = `${row.original.panitiaSafariDaerah.kodeIndeks} · ${row.original.panitiaSafariDaerah.nama}`
        return (
          <span className="block max-w-56 truncate" title={label}>
            {label}
          </span>
        )
      },
    },
    { id: 'periode', header: 'Periode', accessorKey: 'periode' },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => (
        <Badge variant={STATUS_VARIANT[row.original.status]} className="font-semibold whitespace-nowrap">
          {STATUS_LABEL[row.original.status]}
        </Badge>
      ),
    },
    ...fields.map(
      (field): ColumnDef<GridFeatures, LaporanRow> => ({
        id: field.name,
        header: field.label,
        accessorFn: (row) => row.nilai[field.name] ?? '',
        cell: ({ row }) => (
          <span className="block max-w-xs break-words">{formatNilai(row.original.nilai[field.name])}</span>
        ),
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
