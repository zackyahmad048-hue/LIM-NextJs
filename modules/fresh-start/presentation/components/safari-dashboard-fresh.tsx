'use client'

import { useState } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures } from '@/components/data/reui-data-table'
import { Badge } from '@/components/reui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { LAPORAN_FIELDS } from '@/modules/fresh-start/domain/laporan.schema'
import type { KepanitiaanRingkasan, JurnalRingkasanItem } from '@/modules/fresh-start/application/jurnal-service'
import { ambilJurnalDelegasiAction, ambilLaporanPanitiaAction } from '@/modules/fresh-start/presentation/actions/dialog-view.action'
import type { LaporanRingkasanItem } from '@/modules/fresh-start/application/laporan-service'

export type DelegasiDashboardItem = {
  id: string
  nama: string
  safariDaerah: string
  asal: string
  pondok: string
  kamar: string
  titikMukim: string
  titikDakwah: string
  mediator: string
  jurnalHariIni: boolean
  tanggalDaftar: string
}

type SafariDashboardFreshProps = {
  ringkasan: { delegasi: number; titikDakwah: number; kepanitiaan: number; jurnalMasuk: number }
  delegasi: DelegasiDashboardItem[]
  kepanitiaan: KepanitiaanRingkasan[]
}

type Tab = 'delegasi' | 'kepanitiaan'
type SortField = 'nama' | 'kepanitiaan' | 'tanggal' | 'warna'
type SortDir = 'asc' | 'desc'

const ROMAWI: Record<number, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' }

const STATUS_LABEL: Record<LaporanRingkasanItem['status'], string> = {
  DRAFT: 'Draft',
  DIKIRIM: 'Dikirim',
  DITERIMA: 'Diterima',
  DITOLAK: 'Ditolak',
}

const STATUS_VARIANT: Record<LaporanRingkasanItem['status'], 'secondary' | 'warning-light' | 'success-light' | 'destructive-light'> = {
  DRAFT: 'secondary',
  DIKIRIM: 'warning-light',
  DITERIMA: 'success-light',
  DITOLAK: 'destructive-light',
}

// Dashboard Owner/Admin Safari: satu permukaan kaca bersih di atas latar
// dashboard global (alasan kaca: membedakan panel kerja dari foto latar,
// dibatasi pada panel ini saja). Konten lama per-role tidak dirender ulang
// di sini agar kartu ringkasan tidak terduplikasi. Aksi baris membuka
// dialog jurnal delegasi / laporan kepanitiaan (bukan berpindah halaman).
export function SafariDashboardFresh({ ringkasan, delegasi, kepanitiaan }: SafariDashboardFreshProps) {
  const [tab, setTab] = useState<Tab>('delegasi')
  const [sortField, setSortField] = useState<SortField>('nama')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [delegasiTerpilih, setDelegasiTerpilih] = useState<DelegasiDashboardItem | null>(null)
  const [panitiaTerpilih, setPanitiaTerpilih] = useState<KepanitiaanRingkasan | null>(null)
  const [jurnalItems, setJurnalItems] = useState<JurnalRingkasanItem[]>([])
  const [jurnalLoading, setJurnalLoading] = useState(false)
  const [laporanItems, setLaporanItems] = useState<LaporanRingkasanItem[]>([])
  const [laporanLoading, setLaporanLoading] = useState(false)
  const [filterJurnal, setFilterJurnal] = useState('')
  const [filterLaporan, setFilterLaporan] = useState('')

  const bukaJurnal = (item: DelegasiDashboardItem) => {
    setDelegasiTerpilih(item)
    setFilterJurnal('')
    setJurnalItems([])
    setJurnalLoading(true)
    ambilJurnalDelegasiAction(item.id)
      .then((r) => { if (r.ok) setJurnalItems(r.items) })
      .finally(() => setJurnalLoading(false))
  }

  const bukaLaporan = (item: KepanitiaanRingkasan) => {
    setPanitiaTerpilih(item)
    setFilterLaporan('')
    setLaporanItems([])
    setLaporanLoading(true)
    ambilLaporanPanitiaAction(item.id)
      .then((r) => { if (r.ok) setLaporanItems(r.items) })
      .finally(() => setLaporanLoading(false))
  }

  const kolomDelegasi: ColumnDef<DataGridFeatures, DelegasiDashboardItem>[] = [
    { accessorKey: 'nama', header: 'Delegasi' },
    { accessorKey: 'safariDaerah', header: 'Safari Daerah' },
    { accessorKey: 'asal', header: 'Asal Daerah' },
    { accessorKey: 'pondok', header: 'Pondok' },
    { accessorKey: 'kamar', header: 'Kamar' },
    { accessorKey: 'titikMukim', header: 'Titik Mukim' },
    { accessorKey: 'titikDakwah', header: 'Titik Dakwah' },
    { accessorKey: 'mediator', header: 'Mediator' },
    {
      id: 'statusJurnal',
      header: 'Status Jurnal',
      accessorFn: (row) => (row.jurnalHariIni ? 'Sudah mengisi' : 'Belum mengisi'),
      cell: ({ row }) => (
        <Badge variant={row.original.jurnalHariIni ? 'success-light' : 'destructive-light'} className="font-semibold whitespace-nowrap">
          {row.original.jurnalHariIni ? 'Sudah mengisi hari ini' : 'Belum mengisi hari ini'}
        </Badge>
      ),
    },
    {
      id: 'aksi',
      header: 'Aksi',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <button
          type="button"
          className="cursor-pointer whitespace-nowrap underline"
          onClick={() => bukaJurnal(row.original)}
        >
          Tampilkan Jurnal
        </button>
      ),
    },
  ]

  const kolomKepanitiaan: ColumnDef<DataGridFeatures, KepanitiaanRingkasan>[] = [
    {
      id: 'kepanitiaan',
      header: 'Kepanitiaan',
      accessorFn: (row) => `${row.kodeIndeks} · ${row.nama}`,
      cell: ({ row }) => (
        <span className="block max-w-64 truncate font-medium" title={`${row.original.kodeIndeks} · ${row.original.nama}`}>
          {row.original.kodeIndeks} · {row.original.nama}
        </span>
      ),
    },
    { accessorKey: 'jumlahDelegasi', header: 'Jumlah Delegasi' },
    { accessorKey: 'jurnalMasuk', header: 'Jurnal Masuk' },
    { accessorKey: 'laporanMasuk', header: 'Laporan Masuk' },
    {
      id: 'statusLaporan',
      header: 'Status Laporan',
      accessorFn: (row) => (row.belumMengisiLaporan ? 'Belum mengisi' : 'Sudah ada laporan'),
      cell: ({ row }) => (
        <Badge variant={row.original.belumMengisiLaporan ? 'destructive-light' : 'success-light'} className="font-semibold whitespace-nowrap">
          {row.original.belumMengisiLaporan ? 'Belum mengisi laporan' : 'Sudah ada laporan'}
        </Badge>
      ),
    },
    {
      id: 'aksi',
      header: 'Aksi',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <button
          type="button"
          className="cursor-pointer whitespace-nowrap underline"
          onClick={() => bukaLaporan(row.original)}
        >
          Tampilkan Laporan
        </button>
      ),
    },
  ]

  const cards = [
    { label: 'Jumlah Delegasi', value: ringkasan.delegasi },
    { label: 'Jumlah Titik Dakwah', value: ringkasan.titikDakwah },
    { label: 'Jumlah Kepanitiaan', value: ringkasan.kepanitiaan },
    { label: 'Jumlah Jurnal yang Telah Masuk', value: ringkasan.jurnalMasuk },
  ]

  const arah = sortDir === 'asc' ? 1 : -1
  const urutkanDelegasi = [...delegasi].sort((a, b) => {
    if (sortField === 'warna') {
      const beda = Number(a.jurnalHariIni) - Number(b.jurnalHariIni)
      return beda !== 0 ? beda * arah : a.nama.localeCompare(b.nama, 'id') * arah
    }
    if (sortField === 'kepanitiaan') return a.safariDaerah.localeCompare(b.safariDaerah, 'id') * arah
    if (sortField === 'tanggal') return a.tanggalDaftar.localeCompare(b.tanggalDaftar) * arah
    return a.nama.localeCompare(b.nama, 'id') * arah
  })
  const urutkanKepanitiaan = [...kepanitiaan].sort((a, b) => {
    if (sortField === 'warna') {
      const beda = Number(b.belumMengisiLaporan) - Number(a.belumMengisiLaporan)
      return beda !== 0 ? beda * arah : a.nama.localeCompare(b.nama, 'id') * arah
    }
    if (sortField === 'nama') return a.nama.localeCompare(b.nama, 'id') * arah
    return a.kodeIndeks.localeCompare(b.kodeIndeks, 'id') * arah
  })

  const jurnalTerpilih = jurnalItems
  const laporanTerpilih = laporanItems

  const jurnalTersaring = jurnalTerpilih.filter((j) => {
    const q = filterJurnal.trim().toLowerCase()
    if (!q) return true
    const haystack = `${new Date(j.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} ${j.ringkasan} ${j.rincian.map((r) => `${r.label} ${r.isi}`).join(' ')}`.toLowerCase()
    return haystack.includes(q)
  })

  const laporanTersaring = laporanTerpilih.filter((l) => {
    const q = filterLaporan.trim().toLowerCase()
    if (!q) return true
    const haystack = `laporan ${ROMAWI[l.nomor]} ${l.periode} ${STATUS_LABEL[l.status]} ${Object.values(l.nilai).join(' ')}`.toLowerCase()
    return haystack.includes(q)
  })

  const formatNilai = (v: string | number | null | undefined) =>
    typeof v === 'number' ? new Intl.NumberFormat('id-ID').format(v) : (v ?? '-')

  const kpiJurnal = {
    hariTerisi: jurnalTerpilih.length,
    terakhir: jurnalTerpilih[0]
      ? new Date(jurnalTerpilih[0].tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
      : '-',
    kendala: jurnalTerpilih.filter((j) => j.ringkasan.includes('Kendala:')).length,
    persen: Math.min(100, Math.round((jurnalTerpilih.length / 23) * 100)),
  }
  const kpiLaporan = {
    total: laporanTerpilih.length,
    diterima: laporanTerpilih.filter((l) => l.status === 'DITERIMA').length,
    dikirim: laporanTerpilih.filter((l) => l.status === 'DIKIRIM').length,
    draft: laporanTerpilih.filter((l) => l.status === 'DRAFT').length,
    persen: Math.round((new Set(laporanTerpilih.map((l) => l.nomor)).size / 5) * 100),
  }

  return (
    <div className="space-y-6 rounded-2xl border bg-card/70 p-4 shadow-sm backdrop-blur-md sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Safari Ramadan</h1>
        <p className="text-sm text-muted-foreground">Ringkasan delegasi, kepanitiaan, dan jurnal masuk.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2" role="group" aria-label="Pilih tabel">
          <Button type="button" variant={tab === 'delegasi' ? 'default' : 'outline'} aria-pressed={tab === 'delegasi'} onClick={() => setTab('delegasi')}>
            Delegasi
          </Button>
          <Button type="button" variant={tab === 'kepanitiaan' ? 'default' : 'outline'} aria-pressed={tab === 'kepanitiaan'} onClick={() => setTab('kepanitiaan')}>
            Kepanitiaan
          </Button>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="flex items-center gap-2 text-sm">
            Urut berdasarkan
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as SortField)}
              className="rounded-md border bg-transparent px-3 py-2 text-sm"
            >
              <option value="nama">Nama</option>
              <option value="kepanitiaan">Kepanitiaan</option>
              <option value="tanggal" disabled={tab === 'kepanitiaan'}>Tanggal</option>
              <option value="warna">Warna (belum mengisi)</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            Arah
            <select
              value={sortDir}
              onChange={(e) => setSortDir(e.target.value as SortDir)}
              className="rounded-md border bg-transparent px-3 py-2 text-sm"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
        </div>
      </div>

      {tab === 'delegasi' ? (
        <ReuiDataTable
          columns={kolomDelegasi}
          data={urutkanDelegasi}
          searchPlaceholder="Cari delegasi, daerah, atau titik..."
          initialPageSize={10}
        />
      ) : (
        <ReuiDataTable
          columns={kolomKepanitiaan}
          data={urutkanKepanitiaan}
          searchPlaceholder="Cari kepanitiaan..."
          initialPageSize={10}
        />
      )}

      <Sheet open={delegasiTerpilih !== null} onOpenChange={(open) => { if (!open) setDelegasiTerpilih(null) }}>
        <SheetContent side="left" className="w-full overflow-y-auto data-[side=left]:w-screen data-[side=left]:sm:max-w-none">
          <SheetHeader>
            <SheetTitle>Jurnal: {delegasiTerpilih?.nama}</SheetTitle>
            <SheetDescription>
              {delegasiTerpilih?.safariDaerah} · {delegasiTerpilih?.pondok} · Kamar {delegasiTerpilih?.kamar}
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 px-6 pb-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Hari Terisi</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiJurnal.hariTerisi}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Terakhir Diisi</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiJurnal.terakhir}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Hari Berkendala</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiJurnal.kendala}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Status Hari Ini</p>
                <p className="mt-1 text-xl font-bold">{delegasiTerpilih?.jurnalHariIni ? 'Sudah' : 'Belum'}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Kemajuan dari target 23 hari</span>
                <span>{kpiJurnal.persen}%</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${kpiJurnal.persen}%` }} />
              </div>
            </div>
          </div>
          {jurnalLoading ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">Memuat jurnal...</p>
          ) : jurnalTerpilih.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">Belum ada jurnal masuk untuk delegasi ini.</p>
          ) : jurnalTersaring.length === 0 ? (
            <>
              <div className="px-6 pb-2">
                <Input
                  value={filterJurnal}
                  onChange={(e) => setFilterJurnal(e.target.value)}
                  placeholder="Saring tanggal atau kegiatan..."
                  aria-label="Saring jurnal"
                />
              </div>
              <p className="px-6 pb-6 text-sm text-muted-foreground">Tidak ada jurnal yang cocok dengan filter.</p>
            </>
          ) : (
            <div className="space-y-2 px-6 pb-6">
              <div className="space-y-1">
                <Input
                  value={filterJurnal}
                  onChange={(e) => setFilterJurnal(e.target.value)}
                  placeholder="Saring tanggal atau kegiatan..."
                  aria-label="Saring jurnal"
                />
                <p className="text-xs text-muted-foreground">{jurnalTersaring.length} dari {jurnalTerpilih.length} jurnal</p>
              </div>
              {jurnalTersaring.map((j, idx) => (
                <details key={j.id} className="rounded-lg border p-3" open={idx === 0}>
                  <summary className="cursor-pointer">
                    <span className="text-sm font-medium">
                      {new Date(j.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{j.ringkasan}</span>
                  </summary>
                  <dl className="mt-3 space-y-1.5 border-t pt-3">
                    {j.rincian.map((r) => (
                      <div key={r.label} className="flex gap-2 text-sm">
                        <dt className="w-36 shrink-0 text-muted-foreground">{r.label}</dt>
                        <dd className="min-w-0">{r.isi}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Sheet open={panitiaTerpilih !== null} onOpenChange={(open) => { if (!open) setPanitiaTerpilih(null) }}>
        <SheetContent side="left" className="w-full overflow-y-auto data-[side=left]:w-screen data-[side=left]:sm:max-w-none">
          <SheetHeader>
            <SheetTitle>Laporan: {panitiaTerpilih?.kodeIndeks} · {panitiaTerpilih?.nama}</SheetTitle>
            <SheetDescription>
              {panitiaTerpilih?.jumlahDelegasi} delegasi · {panitiaTerpilih?.jurnalMasuk} jurnal masuk
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 px-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Total Laporan</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiLaporan.total}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Diterima</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiLaporan.diterima}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Dikirim</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiLaporan.dikirim}</p>
              </div>
              <div className="rounded-xl border bg-background/70 p-3">
                <p className="text-xs text-muted-foreground">Draft</p>
                <p className="mt-1 text-xl font-bold tabular-nums">{kpiLaporan.draft}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Kelengkapan Laporan I-V</span>
                <span>{kpiLaporan.persen}%</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${kpiLaporan.persen}%` }} />
              </div>
            </div>
          </div>
          {laporanLoading ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">Memuat laporan...</p>
          ) : laporanTerpilih.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">Belum ada laporan masuk untuk kepanitiaan ini.</p>
          ) : laporanTersaring.length === 0 ? (
            <>
              <div className="px-6 pb-2">
                <Input
                  value={filterLaporan}
                  onChange={(e) => setFilterLaporan(e.target.value)}
                  placeholder="Saring periode, status, atau isi laporan..."
                  aria-label="Saring laporan"
                />
              </div>
              <p className="px-6 pb-6 text-sm text-muted-foreground">Tidak ada laporan yang cocok dengan filter.</p>
            </>
          ) : (
            <div className="space-y-2 px-6 pb-6">
              <div className="space-y-1">
                <Input
                  value={filterLaporan}
                  onChange={(e) => setFilterLaporan(e.target.value)}
                  placeholder="Saring periode, status, atau isi laporan..."
                  aria-label="Saring laporan"
                />
                <p className="text-xs text-muted-foreground">{laporanTersaring.length} dari {laporanTerpilih.length} laporan</p>
              </div>
              {laporanTersaring.map((l, idx) => (
                <details key={l.id} className="rounded-lg border p-3" open={idx === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-3">
                    <span>
                      <span className="text-sm font-medium">Laporan {ROMAWI[l.nomor]} · {l.periode}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        Terakhir diubah {new Date(l.updatedAt).toLocaleString('id-ID')}
                      </span>
                    </span>
                    <Badge variant={STATUS_VARIANT[l.status]} className="font-semibold whitespace-nowrap">
                      {STATUS_LABEL[l.status]}
                    </Badge>
                  </summary>
                  <dl className="mt-3 space-y-1.5 border-t pt-3">
                    {LAPORAN_FIELDS[l.nomor].map((field) => (
                      <div key={field.name} className="flex gap-2 text-sm">
                        <dt className="w-48 shrink-0 text-muted-foreground">{field.label}</dt>
                        <dd className="min-w-0 break-words">{formatNilai(l.nilai[field.name])}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
