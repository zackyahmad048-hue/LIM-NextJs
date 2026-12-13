'use client'

import { useState } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures } from '@/components/data/reui-data-table'
import { Badge } from '@/components/reui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronDownIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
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
  const [jurnalTerbuka, setJurnalTerbuka] = useState<Set<string>>(new Set())
  const [laporanTerbuka, setLaporanTerbuka] = useState<Set<string>>(new Set())

  const bukaJurnal = (item: DelegasiDashboardItem) => {
    setDelegasiTerpilih(item)
    setFilterJurnal('')
    setJurnalItems([])
    setJurnalLoading(true)
    ambilJurnalDelegasiAction(item.id)
      .then((r) => {
        if (!r.ok) return
        setJurnalItems(r.items)
        setJurnalTerbuka(new Set(r.items[0] ? [r.items[0].id] : []))
      })
      .finally(() => setJurnalLoading(false))
  }

  const bukaLaporan = (item: KepanitiaanRingkasan) => {
    setPanitiaTerpilih(item)
    setFilterLaporan('')
    setLaporanItems([])
    setLaporanLoading(true)
    ambilLaporanPanitiaAction(item.id)
      .then((r) => {
        if (!r.ok) return
        setLaporanItems(r.items)
        setLaporanTerbuka(new Set(r.items[0] ? [r.items[0].id] : []))
      })
      .finally(() => setLaporanLoading(false))
  }

  const putarJurnal = (id: string) =>
    setJurnalTerbuka((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const putarLaporan = (id: string) =>
    setLaporanTerbuka((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const kolomDelegasi: ColumnDef<DataGridFeatures, DelegasiDashboardItem>[] = [
    { accessorKey: 'nama', header: 'Delegasi', size: 170, minSize: 130 },
    { accessorKey: 'safariDaerah', header: 'Safari Daerah', size: 200, minSize: 150 },
    { accessorKey: 'asal', header: 'Asal Daerah', size: 140, minSize: 110 },
    { accessorKey: 'pondok', header: 'Pondok', size: 150, minSize: 110 },
    { accessorKey: 'kamar', header: 'Kamar', size: 90, minSize: 70 },
    { accessorKey: 'titikMukim', header: 'Titik Mukim', size: 170, minSize: 120 },
    { accessorKey: 'titikDakwah', header: 'Titik Dakwah', size: 190, minSize: 140 },
    { accessorKey: 'mediator', header: 'Mediator', size: 150, minSize: 110 },
    {
      id: 'statusJurnal',
      header: 'Status Jurnal',
      size: 160,
      minSize: 140,
      accessorFn: (row) => (row.jurnalHariIni ? 'Sudah mengisi' : 'Belum mengisi'),
      cell: ({ row }) => (
        <Badge variant={row.original.jurnalHariIni ? 'success-light' : 'destructive-light'} className="font-semibold whitespace-nowrap">
          {row.original.jurnalHariIni ? 'Sudah mengisi' : 'Belum mengisi'}
        </Badge>
      ),
    },
    {
      id: 'aksi',
      header: 'Aksi',
      size: 150,
      minSize: 140,
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Button
          type="button"
          variant="link"
          size="sm"
          className="whitespace-nowrap transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none"
          onClick={() => bukaJurnal(row.original)}
        >
          Tampilkan Jurnal
        </Button>
      ),
    },
  ]

  const kolomKepanitiaan: ColumnDef<DataGridFeatures, KepanitiaanRingkasan>[] = [
    {
      id: 'kepanitiaan',
      header: 'Kepanitiaan',
      size: 220,
      minSize: 160,
      accessorFn: (row) => `${row.kodeIndeks} · ${row.nama}`,
      cell: ({ row }) => (
        <span className="block max-w-64 truncate font-medium" title={`${row.original.kodeIndeks} · ${row.original.nama}`}>
          {row.original.kodeIndeks} · {row.original.nama}
        </span>
      ),
    },
    { accessorKey: 'jumlahDelegasi', header: 'Jumlah Delegasi', size: 130, minSize: 110 },
    { accessorKey: 'jurnalMasuk', header: 'Jurnal Masuk', size: 120, minSize: 100 },
    { accessorKey: 'laporanMasuk', header: 'Laporan Masuk', size: 130, minSize: 110 },
    {
      id: 'statusLaporan',
      header: 'Status Laporan',
      size: 160,
      minSize: 140,
      accessorFn: (row) => (row.belumMengisiLaporan ? 'Belum mengisi' : 'Sudah ada laporan'),
      cell: ({ row }) => (
        <Badge variant={row.original.belumMengisiLaporan ? 'destructive-light' : 'success-light'} className="font-semibold whitespace-nowrap">
          {row.original.belumMengisiLaporan ? 'Belum mengisi' : 'Sudah ada laporan'}
        </Badge>
      ),
    },
    {
      id: 'aksi',
      header: 'Aksi',
      size: 160,
      minSize: 140,
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Button
          type="button"
          variant="link"
          size="sm"
          className="whitespace-nowrap transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none"
          onClick={() => bukaLaporan(row.original)}
        >
          Tampilkan Laporan
        </Button>
      ),
    },
  ]

  const cards = [
    { label: 'Jumlah Delegasi', value: ringkasan.delegasi },
    { label: 'Jumlah Titik Dakwah', value: ringkasan.titikDakwah },
    { label: 'Jumlah Kepanitiaan', value: ringkasan.kepanitiaan },
    { label: 'Jurnal Masuk', value: ringkasan.jurnalMasuk },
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
    <div className="space-y-6 rounded-2xl border bg-card/70 p-4 shadow-sm backdrop-blur-md">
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

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2" role="group" aria-label="Pilih tabel">
          <Button type="button" variant={tab === 'delegasi' ? 'default' : 'outline'} aria-pressed={tab === 'delegasi'} className="transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none" onClick={() => setTab('delegasi')}>
            Delegasi
          </Button>
          <Button type="button" variant={tab === 'kepanitiaan' ? 'default' : 'outline'} aria-pressed={tab === 'kepanitiaan'} className="transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none" onClick={() => setTab('kepanitiaan')}>
            Kepanitiaan
          </Button>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center">
            <span className="text-sm">Urut berdasarkan</span>
            <Select value={sortField} onValueChange={(v) => setSortField(v as SortField)} items={[{ value: 'nama', label: 'Nama' }, { value: 'kepanitiaan', label: 'Kepanitiaan' }, { value: 'tanggal', label: 'Tanggal' }, { value: 'warna', label: 'Warna (belum mengisi)' }]}>
              <SelectTrigger aria-label="Urut berdasarkan" className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nama">Nama</SelectItem>
                <SelectItem value="kepanitiaan">Kepanitiaan</SelectItem>
                <SelectItem value="tanggal" disabled={tab === 'kepanitiaan'}>Tanggal</SelectItem>
                <SelectItem value="warna">Warna (belum mengisi)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center">
            <span className="text-sm">Arah</span>
            <Select value={sortDir} onValueChange={(v) => setSortDir(v as SortDir)} items={[{ value: 'asc', label: 'Naik' }, { value: 'desc', label: 'Turun' }]}>
              <SelectTrigger aria-label="Arah" className="w-full sm:w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asc">Naik</SelectItem>
                <SelectItem value="desc">Turun</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
        <SheetContent side="left" className="w-full overflow-y-auto ease-[cubic-bezier(0.32,0.72,0,1)] duration-[250ms] data-ending-style:duration-[180ms] motion-reduce:transition-[opacity] motion-reduce:duration-150 data-[side=left]:w-screen data-[side=left]:sm:max-w-none data-[side=left]:data-starting-style:translate-x-[-100%] data-[side=left]:data-ending-style:translate-x-[-100%]">
          <div className="mx-auto w-full max-w-4xl">
          <SheetHeader>
            <SheetTitle>Jurnal: {delegasiTerpilih?.nama}</SheetTitle>
            <SheetDescription>
              {delegasiTerpilih?.safariDaerah} · {delegasiTerpilih?.pondok} · Kamar {delegasiTerpilih?.kamar}
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 px-6 pb-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Hari Terisi</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {jurnalLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiJurnal.hariTerisi}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Terakhir Diisi</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {jurnalLoading ? <span className="block h-8 w-24 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiJurnal.terakhir}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Hari Berkendala</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {jurnalLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiJurnal.kendala}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Status Hari Ini</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{delegasiTerpilih?.jurnalHariIni ? 'Sudah' : 'Belum'}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Kemajuan dari target 23 hari</span>
                <span>{jurnalLoading ? '…' : `${kpiJurnal.persen}%`}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `scaleX(${kpiJurnal.persen / 100})` }} />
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
                <div className="relative">
                  <Input
                    value={filterJurnal}
                    onChange={(e) => setFilterJurnal(e.target.value)}
                    placeholder="Saring tanggal atau kegiatan..."
                    aria-label="Saring jurnal"
                    className="pr-9"
                  />
                  {filterJurnal && (
                    <button
                      type="button"
                      aria-label="Bersihkan filter jurnal"
                      onClick={() => setFilterJurnal('')}
                      className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-transform duration-150 hover:bg-secondary active:scale-[0.9] motion-reduce:transition-none"
                    >
                      <XIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              <p className="px-6 pb-6 text-sm text-muted-foreground">Tidak ada jurnal yang cocok dengan filter.</p>
            </>
          ) : (
            <div className="space-y-2 px-6 pb-6">
              <div className="sticky top-0 z-10 -mx-6 space-y-1 bg-popover px-6 py-3">
                <div className="relative">
                  <Input
                    value={filterJurnal}
                    onChange={(e) => setFilterJurnal(e.target.value)}
                    placeholder="Saring tanggal atau kegiatan..."
                    aria-label="Saring jurnal"
                    className="pr-9"
                  />
                  {filterJurnal && (
                    <button
                      type="button"
                      aria-label="Bersihkan filter jurnal"
                      onClick={() => setFilterJurnal('')}
                      className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-transform duration-150 hover:bg-secondary active:scale-[0.9] motion-reduce:transition-none"
                    >
                      <XIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{jurnalTersaring.length} dari {jurnalTerpilih.length} jurnal</p>
              </div>
              {jurnalTersaring.map((j) => (
                <div key={j.id} className="rounded-lg border p-3">
                  <button
                    type="button"
                    aria-expanded={jurnalTerbuka.has(j.id)}
                    onClick={() => putarJurnal(j.id)}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-md text-left focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
                  >
                    <span>
                      <span className="text-sm font-medium">
                        {new Date(j.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{j.ringkasan}</span>
                    </span>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className={cn('mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none', jurnalTerbuka.has(j.id) && 'rotate-180')}
                    />
                  </button>
                  <div className={cn('grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none', jurnalTerbuka.has(j.id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                    <div className="overflow-hidden">
                      <dl className="mt-3 space-y-1.5 border-t pt-3">
                        {j.rincian.map((r) => (
                          <div key={r.label} className="flex flex-col gap-0.5 text-sm sm:flex-row sm:gap-2">
                            <dt className="text-muted-foreground sm:w-36 sm:shrink-0">{r.label}</dt>
                            <dd className="min-w-0 break-words">{r.isi}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={panitiaTerpilih !== null} onOpenChange={(open) => { if (!open) setPanitiaTerpilih(null) }}>
        <SheetContent side="left" className="w-full overflow-y-auto ease-[cubic-bezier(0.32,0.72,0,1)] duration-[250ms] data-ending-style:duration-[180ms] motion-reduce:transition-[opacity] motion-reduce:duration-150 data-[side=left]:w-screen data-[side=left]:sm:max-w-none data-[side=left]:data-starting-style:translate-x-[-100%] data-[side=left]:data-ending-style:translate-x-[-100%]">
          <div className="mx-auto w-full max-w-4xl">
          <SheetHeader>
            <SheetTitle>Laporan: {panitiaTerpilih?.kodeIndeks} · {panitiaTerpilih?.nama}</SheetTitle>
            <SheetDescription>
              {panitiaTerpilih?.jumlahDelegasi} delegasi · {panitiaTerpilih?.jurnalMasuk} jurnal masuk
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 px-6 pb-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Total Laporan</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {laporanLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiLaporan.total}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Diterima</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {laporanLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiLaporan.diterima}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Dikirim</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {laporanLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiLaporan.dikirim}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Draft</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">
                  {laporanLoading ? <span className="block h-8 w-10 animate-pulse rounded bg-muted" aria-hidden="true" /> : kpiLaporan.draft}
                </p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Kelengkapan Laporan I-V</span>
                <span>{laporanLoading ? '…' : `${kpiLaporan.persen}%`}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `scaleX(${kpiLaporan.persen / 100})` }} />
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
                <div className="relative">
                  <Input
                    value={filterLaporan}
                    onChange={(e) => setFilterLaporan(e.target.value)}
                    placeholder="Saring periode, status, atau isi laporan..."
                    aria-label="Saring laporan"
                    className="pr-9"
                  />
                  {filterLaporan && (
                    <button
                      type="button"
                      aria-label="Bersihkan filter laporan"
                      onClick={() => setFilterLaporan('')}
                      className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-transform duration-150 hover:bg-secondary active:scale-[0.9] motion-reduce:transition-none"
                    >
                      <XIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              <p className="px-6 pb-6 text-sm text-muted-foreground">Tidak ada laporan yang cocok dengan filter.</p>
            </>
          ) : (
            <div className="space-y-2 px-6 pb-6">
              <div className="sticky top-0 z-10 -mx-6 space-y-1 bg-popover px-6 py-3">
                <div className="relative">
                  <Input
                    value={filterLaporan}
                    onChange={(e) => setFilterLaporan(e.target.value)}
                    placeholder="Saring periode, status, atau isi laporan..."
                    aria-label="Saring laporan"
                    className="pr-9"
                  />
                  {filterLaporan && (
                    <button
                      type="button"
                      aria-label="Bersihkan filter laporan"
                      onClick={() => setFilterLaporan('')}
                      className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-transform duration-150 hover:bg-secondary active:scale-[0.9] motion-reduce:transition-none"
                    >
                      <XIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{laporanTersaring.length} dari {laporanTerpilih.length} laporan</p>
              </div>
              {laporanTersaring.map((l) => (
                <div key={l.id} className="rounded-lg border p-3">
                  <button
                    type="button"
                    aria-expanded={laporanTerbuka.has(l.id)}
                    onClick={() => putarLaporan(l.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-md text-left focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
                  >
                    <span>
                      <span className="text-sm font-medium">Laporan {ROMAWI[l.nomor]} · {l.periode}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        Terakhir diubah {new Date(l.updatedAt).toLocaleString('id-ID')}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <Badge variant={STATUS_VARIANT[l.status]} className="font-semibold whitespace-nowrap">
                        {STATUS_LABEL[l.status]}
                      </Badge>
                      <ChevronDownIcon
                        aria-hidden="true"
                        className={cn('size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none', laporanTerbuka.has(l.id) && 'rotate-180')}
                      />
                    </span>
                  </button>
                  <div className={cn('grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none', laporanTerbuka.has(l.id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                    <div className="overflow-hidden">
                      <dl className="mt-3 space-y-1.5 border-t pt-3">
                        {LAPORAN_FIELDS[l.nomor].map((field) => (
                          <div key={field.name} className="flex flex-col gap-0.5 text-sm sm:flex-row sm:gap-2">
                            <dt className="text-muted-foreground sm:w-48 sm:shrink-0">{field.label}</dt>
                            <dd className="min-w-0 break-words">{formatNilai(l.nilai[field.name])}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
