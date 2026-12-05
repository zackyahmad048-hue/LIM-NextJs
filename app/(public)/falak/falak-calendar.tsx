// app/(public)/falak/falak-calendar.tsx
'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { keHijri, keJawa } from '@/modules/falak/application/kalender-tanggal'

type Mode = 'masehi' | 'hijri' | 'jawa'

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]
const NAMA_HARI = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const MODE: Mode[] = ['masehi', 'hijri', 'jawa']

interface FalakCalendarProps {
  tanggalDipilih: Date
  onPilihTanggal: (tanggal: Date) => void
}

function samaHari(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate()
}

export function FalakCalendar({ tanggalDipilih, onPilihTanggal }: FalakCalendarProps) {
  const [mode, setMode] = useState<Mode>('masehi')
  const tahun = tanggalDipilih.getFullYear()
  const bulan = tanggalDipilih.getMonth()
  const jumlahHari = new Date(tahun, bulan + 1, 0).getDate()
  const kolomPertama = new Date(tahun, bulan, 1).getDay()
  const hariIni = new Date()

  const hijri = keHijri(tanggalDipilih)
  const jawa = keJawa(tanggalDipilih)
  const judul = mode === 'hijri' && hijri
    ? `${hijri.namaBulan} ${hijri.tahun} H`
    : mode === 'jawa'
      ? `${jawa.bulan} ${jawa.tahun} ${jawa.namaTahun}`
      : `${NAMA_BULAN[bulan]} ${tahun}`

  function pindahBulan(selisih: number) {
    onPilihTanggal(new Date(tahun, bulan + selisih, 1))
  }

  function labelTanggal(tanggal: Date): string {
    if (mode === 'hijri') {
      const h = keHijri(tanggal)
      return h ? `${h.hari} ${h.namaBulan}` : ''
    }
    if (mode === 'jawa') {
      const j = keJawa(tanggal)
      return `${j.tanggal} ${j.bulan}`
    }
    return NAMA_HARI[tanggal.getDay()]
  }

  return (
    <section className="rounded-xl border bg-card p-4 sm:p-6" aria-label="Kalender jadwal shalat">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={() => pindahBulan(-1)}
            aria-label="Bulan sebelumnya"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <h2 className="min-w-0 text-base font-semibold text-foreground sm:text-lg" aria-live="polite">
            {judul}
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={() => pindahBulan(1)}
            aria-label="Bulan berikutnya"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div className="flex rounded-md bg-muted-foreground/10 p-1" role="group" aria-label="Model kalender">
          {MODE.map((pilihan) => (
            <button
              key={pilihan}
              type="button"
              onClick={() => setMode(pilihan)}
              aria-pressed={mode === pilihan}
              className={cn(
                'flex-1 rounded-sm px-3 py-1.5 text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:text-sm',
                mode === pilihan ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
              )}
            >
              {pilihan}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {NAMA_HARI.map((nama) => (
          <div key={nama} className="pb-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
            {nama.slice(0, 3)}
          </div>
        ))}
        {Array.from({ length: kolomPertama }, (_, i) => <div key={`kosong-${i}`} aria-hidden />)}
        {Array.from({ length: jumlahHari }, (_, i) => {
          const tanggal = new Date(tahun, bulan, i + 1)
          const dipilih = samaHari(tanggal, tanggalDipilih)
          const hariIniIni = samaHari(tanggal, hariIni)
          return (
            <button
              key={i}
              type="button"
              onClick={() => onPilihTanggal(tanggal)}
              aria-label={`${i + 1} ${NAMA_BULAN[bulan]} ${tahun}, ${labelTanggal(tanggal)}`}
              aria-current={hariIniIni ? 'date' : undefined}
              aria-pressed={dipilih}
              className={cn(
                'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md border border-transparent px-1 py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:min-h-16',
                dipilih
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted hover:text-foreground',
                hariIniIni && !dipilih && 'border-primary ring-1 ring-primary/40',
              )}
            >
              <span className="text-sm font-semibold tabular-nums sm:text-base">{i + 1}</span>
              <span className={cn(
                'w-full truncate text-[10px] leading-tight sm:text-[11px]',
                dipilih ? 'text-primary-foreground/85' : 'text-muted-foreground',
              )}>
                {labelTanggal(tanggal)}
              </span>
            </button>
          )
        })}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        {mode === 'hijri'
          ? 'Tanggal Hijri mengikuti hisab NU Online (bukan rukyah).'
          : mode === 'jawa'
            ? 'Penanggalan Jawa menurut Betaljemur Adammakna.'
            : 'Pilih tanggal untuk melihat jadwal shalat hari itu.'}
      </p>
    </section>
  )
}
