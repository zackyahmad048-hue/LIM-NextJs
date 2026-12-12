'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  filterFn_arrHas,
  useTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type SortingState,
  type PaginationState,
} from '@tanstack/react-table'
import { DataGrid, DataGridContainer, dataGridFeatures, type DataGridFeatures } from '@/components/reui/data-grid/data-grid'
import { DataGridTable } from '@/components/reui/data-grid/data-grid-table'
import { DataGridPagination } from '@/components/reui/data-grid/data-grid-pagination'
import { DataGridScrollArea } from '@/components/reui/data-grid/data-grid-scroll-area'
import { DataGridColumnVisibility } from '@/components/reui/data-grid/data-grid-column-visibility'
import { DataGridColumnFilter } from '@/components/reui/data-grid/data-grid-column-filter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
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

// Pilot ReUI DataGrid (ADR-016): toolbar search + filter faceted status +
// visibilitas kolom dari ReUI, pagination Bahasa Indonesia.
export function LaporanTable({ rows, fields, nomor }: LaporanTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 20 })

  const columns: ColumnDef<DataGridFeatures, LaporanRow>[] = [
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
      filterFn: filterFn_arrHas,
      cell: ({ row }) => (
        <Badge variant={STATUS_VARIANT[row.original.status]} className="font-semibold whitespace-nowrap">
          {STATUS_LABEL[row.original.status]}
        </Badge>
      ),
    },
    ...fields.map(
      (field): ColumnDef<DataGridFeatures, LaporanRow> => ({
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

  const table = useTable({
    features: dataGridFeatures,
    columns,
    data: rows,
    state: { sorting, columnFilters, globalFilter, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getRowId: (row: LaporanRow) => row.id,
  })

  const kolomStatus = table.getColumn('status')

  return (
    <DataGrid
      table={table}
      recordCount={rows.length}
      tableLayout={{ columnsResizable: true, columnsVisibility: true }}
    >
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Cari panitia, periode, atau isi laporan..."
            className="w-full sm:max-w-sm"
          />
          {kolomStatus && (
            <DataGridColumnFilter
              column={kolomStatus}
              title="Status"
              options={[
                { label: 'Draft', value: 'DRAFT' },
                { label: 'Dikirim', value: 'DIKIRIM' },
                { label: 'Diterima', value: 'DITERIMA' },
                { label: 'Ditolak', value: 'DITOLAK' },
              ]}
            />
          )}
          <DataGridColumnVisibility
            table={table}
            trigger={<Button variant="outline">Kolom</Button>}
          />
        </div>

        <Card className="overflow-hidden p-0">
          <DataGridContainer>
            <DataGridScrollArea>
              <DataGridTable />
            </DataGridScrollArea>
          </DataGridContainer>
        </Card>

        <DataGridPagination
          sizes={[10, 20, 50]}
          rowsPerPageLabel="Baris per halaman"
          previousPageLabel="Sebelumnya"
          nextPageLabel="Berikutnya"
          info="{from} - {to} dari {count} baris"
        />
      </div>
    </DataGrid>
  )
}
