'use client'

// Widget jadwal shalat dengan dua mode waktu: Standar (WIB) dan Istiwa' (WIS).
// Varian "lengkap" untuk halaman publik, "ringkas" untuk kolom samping dashboard.
// Logika data memakai helper yang sudah ada di lib/digital-falak dan modules/falak.

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Loader2, LocateFixed, RefreshCw, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { ModeWaktu } from '@/components/widgets/mode-toggle'
import {
  bacaJadwalCache,
  bacaLokasi,
  deteksiLokasi,
  getJadwal,
  hapusLokasi,
  jamKini,
  LOKASI_DEFAULT,
  simpanJadwalCache,
  simpanLokasi,
  type JadwalLengkap,
  type LokasiFalak,
} from '@/lib/digital-falak'
import { keHijri } from '@/modules/falak/application/kalender-tanggal'
import { keMenit } from '@/modules/falak/domain/digital-falak'
import { waktuShalatBerikutnya, type KunciShalat } from '@/modules/falak/domain/posisi-matahari'

type Varian = 'lengkap' | 'ringkas'

interface BarisWaktu {
  nama: string
  jam: string
  /** Hanya shalat wajib yang punya kunci; Imsak dan Terbit hanya penanda. */
  kunci?: KunciShalat
}

const STORAGE_MODE = 'lim_prayer_mode'

// ---------------------------------------------------------------------------
// Hook data: jadwal, lokasi, jam berjalan, dan mode tersimpan.
// ---------------------------------------------------------------------------
function useJadwalShalat() {
  const [mode, setModeState] = useState<ModeWaktu>('standar')
  const [jadwal, setJadwal] = useState<JadwalLengkap | null>(null)
  const [memuat, setMemuat] = useState(true)
  const [galat, setGalat] = useState<string | null>(null)
  const [basi, setBasi] = useState(false)
  const [lokasi, setLokasi] = useState<LokasiFalak>(LOKASI_DEFAULT)
  const [mendeteksi, setMendeteksi] = useState(false)
  // null di render pertama agar hidrasi server/klien sama.
  const [kini, setKini] = useState<Date | null>(null)
  const fetchIdRef = useRef(0)

  useEffect(() => {
    const tick = () => setKini(new Date())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    queueMicrotask(() => {
      setLokasi(bacaLokasi())
      try {
        const tersimpan = localStorage.getItem(STORAGE_MODE)
        if (tersimpan === 'standar' || tersimpan === 'istiwa') setModeState(tersimpan)
      } catch {
        // localStorage tidak tersedia (mode privat): pakai default.
      }
    })
  }, [])

  const setMode = useCallback((m: ModeWaktu) => {
    setModeState(m)
    try {
      localStorage.setItem(STORAGE_MODE, m)
    } catch {
      // abaikan
    }
  }, [])

  const muatJadwal = useCallback(async (loc: LokasiFalak) => {
    const fetchId = ++fetchIdRef.current
    try {
      setMemuat(true)
      setGalat(null)
      const hasil = await getJadwal(loc)
      if (fetchId !== fetchIdRef.current) return
      setJadwal(hasil)
      setBasi(false)
      simpanJadwalCache(loc, hasil)
    } catch (err) {
      if (fetchId !== fetchIdRef.current) return
      const cache = bacaJadwalCache(loc)
      if (cache) {
        setJadwal(cache)
        setBasi(true)
      } else {
        setGalat(err instanceof Error ? err.message : 'Terjadi kesalahan')
      }
    } finally {
      if (fetchId === fetchIdRef.current) setMemuat(false)
    }
  }, [])

  useEffect(() => {
    queueMicrotask(() => void muatJadwal(lokasi))
  }, [lokasi, muatJadwal])

  async function deteksi() {
    if (!navigator.geolocation) {
      toast.error('Browser Anda tidak mendukung deteksi lokasi')
      return
    }
    setMendeteksi(true)
    try {
      const baru = await deteksiLokasi()
      setLokasi(baru)
      simpanLokasi(baru)
      toast.success(`Lokasi diperbarui: ${baru.name}`)
    } catch (err) {
      const e = err as GeolocationPositionError
      const pesan: Record<number, string> = {
        [e.PERMISSION_DENIED]: 'Izin lokasi ditolak. Memakai lokasi default (Lirboyo).',
        [e.POSITION_UNAVAILABLE]: 'Informasi lokasi tidak tersedia',
        [e.TIMEOUT]: 'Waktu deteksi lokasi habis',
      }
      toast.error(pesan[e.code] ?? 'Gagal mendeteksi lokasi')
    } finally {
      setMendeteksi(false)
    }
  }

  function resetLokasi() {
    setLokasi(LOKASI_DEFAULT)
    hapusLokasi()
    toast.success('Lokasi direset ke Markaz Lirboyo')
  }

  return {
    mode,
    setMode,
    jadwal,
    memuat,
    galat,
    basi,
    lokasi,
    mendeteksi,
    kini,
    deteksi,
    resetLokasi,
    muatUlang: () => muatJadwal(lokasi),
  }
}

// ---------------------------------------------------------------------------
// Utilitas tampilan
// ---------------------------------------------------------------------------
function keDetik(jam: string): number {
  const [h = 0, m = 0, s = 0] = jam.split(':').map(Number)
  return h * 3600 + m * 60 + s
}

/** "1 jam 12 mnt", "8 mnt", "45 dtk" */
function formatSisa(detik: number): string {
  const j = Math.floor(detik / 3600)
  const m = Math.floor((detik % 3600) / 60)
  if (j > 0) return `${j} jam ${m} mnt`
  if (m > 0) return `${m} mnt`
  return `${detik} dtk`
}

const NAMA_SHALAT: Record<KunciShalat, string> = {
  subuh: 'Subuh',
  dzuhur: 'Dzuhur',
  ashar: 'Ashar',
  maghrib: 'Maghrib',
  isya: 'Isya',
}

// ---------------------------------------------------------------------------
// Toggle mini WIB | WIS — menempel di samping jam, sekaligus menjadi label zona.
// ---------------------------------------------------------------------------
const PILIHAN_MODE: ReadonlyArray<{ nilai: ModeWaktu; label: string; judul: string }> = [
  { nilai: 'standar', label: 'WIB', judul: 'Waktu Standar (WIB)' },
  { nilai: 'istiwa', label: 'WIS', judul: "Waktu Istiwa' (WIS)" },
]

function ModeMini({ value, onChange }: { value: ModeWaktu; onChange: (m: ModeWaktu) => void }) {
  return (
    <div
      role="group"
      aria-label="Mode waktu"
      className="inline-flex shrink-0 rounded-lg border border-border bg-background p-0.5"
    >
      {PILIHAN_MODE.map((p) => {
        const aktif = value === p.nilai
        return (
          <motion.button
            key={p.nilai}
            type="button"
            onClick={() => onChange(p.nilai)}
            aria-pressed={aktif}
            aria-label={p.judul}
            title={p.judul}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={cn(
              'relative h-7 rounded-md px-2 text-xs font-semibold tracking-wide outline-none transition-colors sm:px-2.5',
              'before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[""]',
              'focus-visible:ring-2 focus-visible:ring-ring/50',
              aktif
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {p.label}
          </motion.button>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Komponen
// ---------------------------------------------------------------------------
export function JadwalShalatWidget({
  varian = 'lengkap',
  className,
}: {
  varian?: Varian
  className?: string
}) {
  const d = useJadwalShalat()
  const ringkas = varian === 'ringkas'

  const waktu = d.jadwal ? (d.mode === 'istiwa' ? d.jadwal.wis : d.jadwal.ws) : null
  const selisih = d.mode === 'istiwa' ? d.jadwal?.selisih : undefined
  const jamTampil = d.kini ? jamKini(d.kini, selisih) : ''
  // Diambil dari jam klien yang sudah ada di state, bukan new Date() saat render.
  const tanggalTampil = d.kini
    ? d.kini.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''
  const hijri = d.kini ? keHijri(d.kini) : null
  const hijriTampil = hijri
    ? `${hijri.hari} ${hijri.namaBulan} ${hijri.tahun} H`
    : ''

  const baris: BarisWaktu[] = waktu
    ? [
        ...(ringkas ? [] : [{ nama: 'Imsak', jam: waktu.imsak }]),
        { nama: 'Subuh', jam: waktu.subuh, kunci: 'subuh' },
        ...(ringkas ? [] : [{ nama: 'Terbit', jam: waktu.terbit }]),
        { nama: 'Dzuhur', jam: waktu.dzuhur, kunci: 'dzuhur' },
        { nama: 'Ashar', jam: waktu.ashar, kunci: 'ashar' },
        { nama: 'Maghrib', jam: waktu.maghrib, kunci: 'maghrib' },
        { nama: 'Isya', jam: waktu.isya, kunci: 'isya' },
      ]
    : []

  // Shalat berikutnya dihitung dengan jam yang sama dengan yang tampil di layar.
  // Setelah Isya, yang berikutnya adalah Subuh besok (perkiraan memakai jadwal hari ini).
  const berikutnyaHariIni =
    waktu && jamTampil ? waktuShalatBerikutnya(waktu, keMenit(jamTampil)) : null
  const berikutnya: KunciShalat | null = waktu && jamTampil ? (berikutnyaHariIni ?? 'subuh') : null
  const sisaDetik =
    waktu && jamTampil && berikutnya
      ? (() => {
          const target = keMenit(waktu[berikutnya]) * 60
          const sekarang = keDetik(jamTampil)
          return target > sekarang ? target - sekarang : target + 86400 - sekarang
        })()
      : null

  const bukanDefault = d.lokasi.name !== LOKASI_DEFAULT.name

  return (
    <section
      aria-label="Jadwal shalat hari ini"
      className={cn(
        'w-full rounded-2xl border border-border bg-card text-card-foreground shadow-xs',
        ringkas ? 'p-3 sm:p-4' : 'w-full p-4 sm:p-5 lg:p-6',
        className,
      )}
    >
      {/* Kepala: lokasi + aksi lokasi */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-primary">Jadwal shalat</h2>
          <p className="mt-0.5 truncate text-xs text-muted-foreground" title={d.lokasi.name}>
            {d.lokasi.name}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {bukanDefault && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={d.resetLokasi}
              aria-label="Reset ke Markaz Lirboyo"
              title="Reset ke Markaz Lirboyo"
            >
              <RotateCcw className="size-4" aria-hidden />
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={d.deteksi}
            disabled={d.mendeteksi}
            aria-label="Gunakan lokasi saya"
            title="Gunakan lokasi saya"
          >
            {d.mendeteksi ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <LocateFixed className="size-4" aria-hidden />
            )}
          </Button>
        </div>
      </div>

      {/* Jam berjalan + hitung mundur */}
      <div className={cn(
        'rounded-xl bg-muted/60',
        ringkas ? 'mt-3 px-3 py-3' : 'mt-4 px-3 py-3 sm:px-4 sm:py-4',
      )}>
        <div className="flex items-baseline justify-between gap-2">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'font-mono font-semibold tracking-tight text-foreground tabular-nums',
              ringkas ? 'text-2xl' : 'text-3xl sm:text-4xl',
            )}
            suppressHydrationWarning
          >
            {jamTampil || '--:--:--'}
          </motion.span>
          <ModeMini value={d.mode} onChange={d.setMode} />
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground" aria-live="polite">
          {berikutnya && sisaDetik !== null ? (
            <>
              <span className="font-semibold text-foreground">{NAMA_SHALAT[berikutnya]}</span>{' '}
              {berikutnyaHariIni ? '' : 'besok '}dalam{' '}
              <span className="font-medium text-foreground tabular-nums">{formatSisa(sisaDetik)}</span>
            </>
          ) : (
            'Memuat waktu…'
          )}
        </p>
        {(tanggalTampil || hijriTampil) && (
          <div className="mt-0.5 flex flex-col gap-0.5 text-xs text-muted-foreground tabular-nums sm:flex-row sm:items-baseline sm:gap-x-3">
            {tanggalTampil && (
              <span suppressHydrationWarning>{tanggalTampil}</span>
            )}
            {hijriTampil && (
              <span className="font-medium text-foreground/85" suppressHydrationWarning>
                {hijriTampil}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Memuat */}
      {d.memuat && (
        <div className="mt-3 space-y-1" aria-hidden>
          {Array.from({ length: ringkas ? 5 : 7 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex items-center justify-between px-3 py-2.5"
            >
              <div className="h-4 w-16 rounded bg-muted" />
              <div className="h-4 w-12 rounded bg-muted" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Galat */}
      {d.galat && !d.memuat && (
        <div className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-destructive" aria-hidden />
            <div className="flex-1">
              <p className="text-sm font-medium text-destructive">Gagal memuat jadwal</p>
              <p className="mt-1 text-xs text-muted-foreground">{d.galat}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={d.muatUlang}>
                <RefreshCw className="mr-2 size-3" aria-hidden />
                Coba lagi
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Daftar waktu */}
      {!d.memuat && !d.galat && (
        <>
          {d.basi && (
            <p className="mt-3 rounded-xl bg-warning/15 px-3 py-2 text-xs text-warning-foreground">
              Server jadwal sedang tidak tersedia — menampilkan data terakhir yang tersimpan.
            </p>
          )}

          <ul className="mt-3 divide-y divide-border/60">
            {baris.map((item) => {
              const giliran = item.kunci !== undefined && item.kunci === berikutnya
              const penanda = item.kunci === undefined
              return (
                <li
                  key={item.nama}
                  aria-current={giliran ? 'time' : undefined}
                  className={cn(
                    'flex items-center justify-between px-3 text-sm',
                    ringkas ? 'py-2.5' : 'py-3',
                    giliran && 'rounded-xl bg-primary text-primary-foreground',
                  )}
                >
                  <span
                    className={cn(
                      giliran ? 'font-semibold' : penanda ? 'text-muted-foreground' : 'text-foreground',
                    )}
                  >
                    {item.nama}
                  </span>
                  <span
                    className={cn(
                      'font-mono tabular-nums',
                      giliran ? 'font-semibold' : penanda ? 'text-muted-foreground' : 'text-foreground',
                    )}
                  >
                    {item.jam}
                  </span>
                </li>
              )
            })}
          </ul>

          {!ringkas && (
            <p className="mt-4 text-xs text-muted-foreground">
              {d.mode === 'istiwa'
                ? "Waktu Istiwa' (WIS) mengikuti hisab Digital Falak"
                : 'Sumber: Digital Falak API · Hisab Digital Falak'}
            </p>
          )}
        </>
      )}
    </section>
  )
}

// Alias agar impor existentes (app/(public)/page.tsx) tetap bekerja.
export { JadwalShalatWidget as PrayerTimeBar }
