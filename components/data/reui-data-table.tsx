'use client'

import { useState } from 'react'
import {
  flexRender,
  useTable,
  type ColumnDef,
  type ColumnVisibilityState,
  type PaginationState,
  type RowData,
  type SortingState,
} from '@tanstack/react-table'
import { DataGrid, DataGridContainer, dataGridFeatures, type DataGridFeatures } from '@/components/reui/data-grid/data-grid'
import { DataGridTable } from '@/components/reui/data-grid/data-grid-table'
import { DataGridPagination } from '@/components/reui/data-grid/data-grid-pagination'
import { DataGridScrollArea } from '@/components/reui/data-grid/data-grid-scroll-area'
import { DataGridColumnVisibility } from '@/components/reui/data-grid/data-grid-column-visibility'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export type { DataGridFeatures }

type ReuiDataTableProps<TData extends RowData> = {
  columns: ColumnDef<DataGridFeatures, TData>[]
  data: TData[]
  searchPlaceholder?: string
  initialPageSize?: number
}

// Tabel generik di atas ReUI DataGrid (ADR-016 tahap 3): pencarian global,
// sorting header, visibilitas kolom, pagination Bahasa Indonesia.
export function ReuiDataTable<TData extends RowData>({
  columns,
  data,
  searchPlaceholder = 'Cari...',
  initialPageSize = 20,
}: ReuiDataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: initialPageSize })

  const table = useTable({
    features: dataGridFeatures,
    columns,
    data,
    state: { sorting, globalFilter, columnVisibility, pagination },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getRowId: (row: TData) => (row as { id: string }).id,
  })

  return (
    <DataGrid table={table} recordCount={data.length} tableLayout={{ columnsResizable: true, columnsVisibility: true }}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full sm:max-w-sm"
          />
          <DataGridColumnVisibility table={table} trigger={<Button variant="outline">Kolom</Button>} />
        </div>

        <Card className="hidden overflow-hidden p-0 md:block">
          <DataGridContainer className="[&_[data-slot=scroll-area-content]]:pb-3">
            <DataGridScrollArea>
              <DataGridTable />
            </DataGridScrollArea>
          </DataGridContainer>
        </Card>

        {/* <md: satu baris = satu kartu, tanpa gulir horizontal (UI-MOBILE-STANDAR §7.4). */}
        <ul data-slot="reui-data-table-cards" className="space-y-3 md:hidden">
          {table.getRowModel().rows.map((row) => (
            <li key={row.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <dl className="space-y-2">
                {row.getVisibleCells().map((cell) => {
                  const header = cell.column.columnDef.header
                  return (
                    <div key={cell.id} className="grid grid-cols-3 gap-2">
                      <dt className="text-sm text-muted-foreground">
                        {typeof header === 'string' ? header : cell.column.id}
                      </dt>
                      <dd className="col-span-2 text-sm break-words">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </li>
          ))}
        </ul>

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
