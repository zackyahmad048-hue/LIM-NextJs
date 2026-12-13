'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  useTable,
  type ColumnDef,
  type ColumnVisibilityState,
  type PaginationState,
  type SortingState,
  type Updater,
} from '@tanstack/react-table'
import { DataGrid, DataGridContainer, dataGridFeatures, type DataGridFeatures } from '@/components/reui/data-grid/data-grid'
import { DataGridTable } from '@/components/reui/data-grid/data-grid-table'
import { DataGridPagination } from '@/components/reui/data-grid/data-grid-pagination'
import { DataGridScrollArea } from '@/components/reui/data-grid/data-grid-scroll-area'
import { DataGridColumnVisibility } from '@/components/reui/data-grid/data-grid-column-visibility'
import { DataGridColumnHeader } from '@/components/reui/data-grid/data-grid-column-header'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/reui/badge'
import type { LaporanRow } from '@/modules/fresh-start/application/laporan-service'
import type { FieldDef } from '@/modules/fresh-start/domain/laporan.schema'

type LaporanTableProps = {
  rows: LaporanRow[]
  fields: FieldDef[]
  nomor: number
  total: number
  halaman: number
  ukuran: number
  cari: string
  status: string
  urut: string
  arah: 'asc' | 'desc'
}

const STATUS_LABEL: Record<LaporanRow['status'], string> = {
  DRAFT: 'Draft',
  DIKIRIM: 'Dikirim',
  DITERIMA: 'Diterima',
  DITOLAK: 'Ditolak',
}

const STATUS_VARIANT: Record<LaporanRow['status'], 'secondary' | 'warning-light' | 'success-light' | 'destructive-light'> = {
  DRAFT: 'secondary',
  DIKIRIM: 'warning-light',
  DITERIMA: 'success-light',
  DITOLAK: 'destructive-light',
}

const formatNilai = (v: string | number | null | undefined) =>
  typeof v === 'number' ? new Intl.NumberFormat('id-ID').format(v) : (v ?? '-')

// Mode server (manual): pencarian/filter/sort/pagination terjadi di DB
// lewat parameter URL; tabel hanya me-render halaman yang diminta server.
export function LaporanTable({ rows, fields, nomor, total, halaman, ukuran, cari, status, urut, arah }: LaporanTableProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [kataKunci, setKataKunci] = useState(cari)
  const timerCari = useRef<number | undefined>(undefined)

  const pushParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === '') params.delete(key)
      else params.set(key, value)
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const sorting: SortingState = [{ id: urut, desc: arah === 'desc' }]
  const pagination: PaginationState = { pageIndex: halaman - 1, pageSize: ukuran }

  const handleSorting = (updater: Updater<SortingState>) => {
    const next = typeof updater === 'function' ? updater(sorting) : updater
    const first = next[0]
    pushParams({
      urut: first ? first.id : 'updatedAt',
      arah: first ? (first.desc ? 'desc' : 'asc') : 'desc',
      halaman: undefined,
    })
  }

  const handlePagination = (updater: Updater<PaginationState>) => {
    const next = typeof updater === 'function' ? updater(pagination) : updater
    pushParams({ halaman: String(next.pageIndex + 1), ukuran: String(next.pageSize) })
  }

  const columns: ColumnDef<DataGridFeatures, LaporanRow>[] = [
    {
      id: 'panitia',
      size: 220,
      minSize: 160,
      header: ({ column }) => <DataGridColumnHeader title="Panitia" column={column} />,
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
    {
      id: 'periode',
      size: 90,
      minSize: 70,
      header: ({ column }) => <DataGridColumnHeader title="Periode" column={column} />,
      accessorKey: 'periode',
    },
    {
      id: 'status',
      size: 130,
      minSize: 110,
      header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />,
      accessorKey: 'status',
      cell: ({ row }) => (
        <Badge variant={STATUS_VARIANT[row.original.status]} className="font-semibold whitespace-nowrap">
          {STATUS_LABEL[row.original.status]}
        </Badge>
      ),
    },
    ...fields.map(
      (field): ColumnDef<DataGridFeatures, LaporanRow> => ({
        id: field.name,
        size: 180,
        minSize: 120,
        header: ({ column }) => (
          <DataGridColumnHeader
            title={field.label}
            column={column}
            className="h-auto max-w-full min-h-6 min-w-0 shrink justify-start whitespace-normal break-words text-left"
          />
        ),
        accessorFn: (row) => row.nilai[field.name] ?? '',
        cell: ({ row }) => (
          <span className="block max-w-xs break-words">{formatNilai(row.original.nilai[field.name])}</span>
        ),
      }),
    ),
    {
      id: 'aksi',
      size: 90,
      minSize: 80,
      header: 'Aksi',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Link
          href={`/dashboard/fresh/laporan/${nomor}/${encodeURIComponent(row.original.periode)}?panitia=${row.original.panitiaSafariDaerah.id}`}
          className="inline-flex min-h-9 items-center rounded-full px-2 whitespace-nowrap underline underline-offset-4 transition-transform duration-150 hover:bg-secondary active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none motion-reduce:transition-none"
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
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: Math.max(1, Math.ceil(total / ukuran)),
    state: { sorting, columnVisibility, pagination },
    onSortingChange: handleSorting,
    onPaginationChange: handlePagination,
    onColumnVisibilityChange: setColumnVisibility,
    getRowId: (row: LaporanRow) => row.id,
  })

  useEffect(() => () => window.clearTimeout(timerCari.current), [])

  return (
    <DataGrid table={table} recordCount={total} tableLayout={{ columnsResizable: true, columnsVisibility: true }}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex w-full gap-2 sm:max-w-sm">
            <Input
              value={kataKunci}
              onChange={(e) => {
                const nilai = e.target.value
                setKataKunci(nilai)
                window.clearTimeout(timerCari.current)
                timerCari.current = window.setTimeout(() => {
                  pushParams({ cari: nilai.trim() || undefined, halaman: undefined })
                }, 300)
              }}
              placeholder="Cari panitia, periode, atau isi laporan..."
              className="w-full"
            />
            <Button
              type="button"
              variant="outline"
              className="transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none"
              onClick={() => {
                window.clearTimeout(timerCari.current)
                pushParams({ cari: kataKunci.trim() || undefined, halaman: undefined })
              }}
            >
              Cari
            </Button>
          </div>
          <Select value={status || '__all'} onValueChange={(v) => pushParams({ status: v && v !== '__all' ? v : undefined, halaman: undefined })} items={[{ value: '__all', label: 'Status: Semua' }, { value: 'DRAFT', label: 'Draft' }, { value: 'DIKIRIM', label: 'Dikirim' }, { value: 'DITERIMA', label: 'Diterima' }, { value: 'DITOLAK', label: 'Ditolak' }]}>
            <SelectTrigger aria-label="Filter status" className="w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all">Status: Semua</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="DIKIRIM">Dikirim</SelectItem>
              <SelectItem value="DITERIMA">Diterima</SelectItem>
              <SelectItem value="DITOLAK">Ditolak</SelectItem>
            </SelectContent>
          </Select>
          <DataGridColumnVisibility table={table} trigger={<Button variant="outline">Kolom</Button>} />
        </div>

        <Card className="overflow-hidden p-0">
          <DataGridContainer className="[&_[data-slot=scroll-area-content]]:pb-3">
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
