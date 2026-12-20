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
import { ListStagger } from '@/components/motion/list-stagger'

export type { DataGridFeatures }

declare module '@/components/reui/data-grid/data-grid' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface DataGridColumnMeta<TData> {
    mobileLabel?: string
    mobileRole?: 'title' | 'actions'
    mobileHidden?: boolean
  }
}

export type MobileColumnMeta = {
  mobileLabel?: string
  mobileRole?: 'title' | 'actions'
  mobileHidden?: boolean
}

type ReuiDataTableProps<TData extends RowData> = {
  columns: ColumnDef<DataGridFeatures, TData>[]
  data: TData[]
  searchPlaceholder?: string
  initialPageSize?: number
  /** Sembunyikan pencarian bawaan (mis. halaman sudah punya filter server-side). */
  showSearch?: boolean
  /** Sembunyikan pagination bawaan (mis. halaman pakai pagination server-side). */
  showPagination?: boolean
  /** Jumlah record total untuk info pagination. Default: data.length. */
  recordCount?: number
}

// Tabel generik di atas ReUI DataGrid (ADR-016 tahap 3): pencarian global,
// sorting header, visibilitas kolom, pagination Bahasa Indonesia.
export function ReuiDataTable<TData extends RowData>({
  columns,
  data,
  searchPlaceholder = 'Cari...',
  initialPageSize = 20,
  showSearch = true,
  showPagination = true,
  recordCount,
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
    <DataGrid table={table} recordCount={recordCount ?? data.length} tableLayout={{ columnsResizable: true, columnsVisibility: true }}>
      <div className="space-y-3">
        {showSearch ? (
          <div className="flex flex-wrap items-center gap-3">
            <Input
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full sm:max-w-sm"
            />
            <DataGridColumnVisibility table={table} trigger={<Button variant="outline">Kolom</Button>} />
          </div>
        ) : null}

        <Card className="hidden overflow-hidden p-0 md:block">
          <DataGridContainer className="[&_[data-slot=scroll-area-content]]:pb-3">
            <DataGridScrollArea>
              <DataGridTable />
            </DataGridScrollArea>
          </DataGridContainer>
        </Card>

        {/* <md: satu baris = satu kartu, tanpa gulir horizontal (UI-MOBILE-STANDAR §7.4). */}
        <ListStagger as="ul" data-slot="reui-data-table-cards" className="space-y-3 md:hidden">
          {table.getRowModel().rows.map((row) => {
            const cells = row.getVisibleCells()
            const titleCell = cells.find((cell) => (cell.column.columnDef.meta as MobileColumnMeta | undefined)?.mobileRole === 'title')
            const actionCell = cells.find((cell) => (cell.column.columnDef.meta as MobileColumnMeta | undefined)?.mobileRole === 'actions')
            const bodyCells = cells.filter((cell) => {
              const meta = cell.column.columnDef.meta as MobileColumnMeta | undefined
              if (meta?.mobileRole === 'title' || meta?.mobileRole === 'actions') return false
              if (meta?.mobileHidden) return false
              return true
            })
            return (
              <div key={row.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                {titleCell ? (
                  <p className="mb-3 text-base font-semibold text-foreground break-words">
                    {flexRender(titleCell.column.columnDef.cell, titleCell.getContext())}
                  </p>
                ) : null}
                <dl className="space-y-2">
                  {bodyCells.map((cell) => {
                    const meta = cell.column.columnDef.meta as MobileColumnMeta | undefined
                    const header = cell.column.columnDef.header
                    const label = meta?.mobileLabel ?? (typeof header === 'string' ? header : cell.column.id)
                    return (
                      <div key={cell.id} className="grid grid-cols-3 gap-2">
                        <dt className="text-sm text-muted-foreground">{label}</dt>
                        <dd className="col-span-2 text-sm break-words">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
                {actionCell ? (
                  <div className="mt-4 border-t border-border pt-3" data-slot="reui-data-table-card-actions">
                    {flexRender(actionCell.column.columnDef.cell, actionCell.getContext())}
                  </div>
                ) : null}
              </div>
            )
          })}
        </ListStagger>

        {showPagination ? (
          <DataGridPagination
            sizes={[10, 20, 50]}
            rowsPerPageLabel="Baris per halaman"
            previousPageLabel="Sebelumnya"
            nextPageLabel="Berikutnya"
            info="{from} - {to} dari {count} baris"
          />
        ) : null}
      </div>
    </DataGrid>
  )
}
