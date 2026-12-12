'use client'

import { useState } from 'react'
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  flexRender,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type RowData,
  type SortingState,
} from '@tanstack/react-table'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export type DataTableFilter = {
  columnId: string
  label: string
  options: { value: string; label: string }[]
}

// Bundle fitur TanStack v9 untuk DataTable generik (ADR-016).
// Pembungkus tabel (Laporan/Roster/Delegasi) memakai ColumnDef<GridFeatures, TData>.
export const gridFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  columnVisibilityFeature,
})
export type GridFeatures = typeof gridFeatures

type DataTableProps<TData extends RowData> = {
  columns: ColumnDef<GridFeatures, TData>[]
  data: TData[]
  searchPlaceholder?: string
  filters?: DataTableFilter[]
  initialPageSize?: number
}

// Tabel data client-side (TanStack): pencarian global, sort per kolom,
// filter kolom opsional, visibilitas kolom, dan pagination.
// Data datang dari Server Component sebagai props serializable.
export function DataTable<TData extends RowData>({
  columns,
  data,
  searchPlaceholder = 'Cari...',
  filters,
  initialPageSize = 20,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: initialPageSize })

  // v9 tidak punya filterFn default per kolom: pasang includesString bila kolom tidak menentukan sendiri.
  const columnsWithFilter = columns.map((column) => ({
    ...column,
    filterFn: column.filterFn ?? filterFn_includesString,
  })) as typeof columns

  const table = useTable({
    features: gridFeatures,
    data,
    columns: columnsWithFilter,
    state: { sorting, columnFilters, globalFilter, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Input
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full sm:max-w-sm"
        />
        {filters?.map((filter) => (
          <select
            key={filter.columnId}
            aria-label={filter.label}
            className="rounded-md border bg-transparent px-3 py-2 text-sm"
            value={(table.getColumn(filter.columnId)?.getFilterValue() as string | undefined) ?? ''}
            onChange={(e) =>
              table.getColumn(filter.columnId)?.setFilterValue(e.target.value === '' ? undefined : e.target.value)
            }
          >
            <option value="">{filter.label}: Semua</option>
            {filter.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger className={`${buttonVariants({ variant: 'outline' })} sm:ml-auto`}>
            Kolom
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Tampilkan kolom</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {table.getAllColumns().filter((c) => c.getCanHide()).map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(Boolean(value))}
              >
                {typeof column.columnDef.header === 'string' ? column.columnDef.header : column.id}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="relative rounded-lg border">
        <Table>
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.column.getCanSort() ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 font-medium"
                        onClick={() => header.column.toggleSorting(header.column.getIsSorted() === 'asc')}
                        aria-sort={
                          header.column.getIsSorted() === 'asc'
                            ? 'ascending'
                            : header.column.getIsSorted() === 'desc'
                              ? 'descending'
                              : undefined
                        }
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getIsSorted() === 'asc' ? ' ▲' : header.column.getIsSorted() === 'desc' ? ' ▼' : ''}
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-24 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <p>Tidak ada baris yang cocok dengan pencarian atau filter saat ini.</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setGlobalFilter('')
                        setColumnFilters([])
                      }}
                    >
                      Hapus pencarian &amp; filter
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="tabular-nums">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-muted-foreground">
          Halaman {pagination.pageIndex + 1} dari {table.getPageCount() || 1} · {table.getFilteredRowModel().rows.length} baris
        </p>
        <div className="flex items-center gap-2">
          <select
            aria-label="Baris per halaman"
            className="rounded-md border bg-transparent px-2 py-1.5"
            value={pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[10, 20, 50, 100].map((size) => (
              <option key={size} value={size}>{size}/halaman</option>
            ))}
          </select>
          <Button type="button" variant="outline" size="sm" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
            Sebelumnya
          </Button>
          <Button type="button" variant="outline" size="sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
            Berikutnya
          </Button>
        </div>
      </div>
    </div>
  )
}
