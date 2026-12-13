'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures } from '@/components/data/reui-data-table'

export type RosterItem = {
  id: string
  delegasiNama: string
  kultum: string
  muasyaroh: string
  imam: string
  tarawih: string
  tpq: string
  ngajiKuping: string
  kuliahSubuh: string
  ziarah: string
  bakti: string
  kegiatanPositif: string
  kendala: string
}

const columns: ColumnDef<DataGridFeatures, RosterItem>[] = [
  { accessorKey: 'delegasiNama', header: 'Delegasi' },
  { accessorKey: 'kultum', header: 'Kultum' },
  { accessorKey: 'muasyaroh', header: 'Muasyaroh' },
  { accessorKey: 'imam', header: 'Imam' },
  { accessorKey: 'tarawih', header: 'Tarawih' },
  { accessorKey: 'tpq', header: 'TPQ' },
  { accessorKey: 'ngajiKuping', header: 'Ngaji Kuping' },
  { accessorKey: 'kuliahSubuh', header: 'Kuliah Shubuh' },
  { accessorKey: 'ziarah', header: 'Ziarah' },
  { accessorKey: 'bakti', header: 'Bakti Sosial' },
  { accessorKey: 'kegiatanPositif', header: 'Kegiatan Positif' },
  { accessorKey: 'kendala', header: 'Kendala' },
]

export function RosterTable({ items }: { items: RosterItem[] }) {
  return <ReuiDataTable columns={columns} data={items} searchPlaceholder="Cari delegasi atau kegiatan..." initialPageSize={10} />
}
