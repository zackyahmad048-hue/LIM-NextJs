// lib/digital-falak.ts
// Satu klien API Digital Falak, dipakai widget homepage dan halaman /falak.
import { z } from 'zod'
import {
  jadwalApiSchema,
  kiblatApiSchema,
  waktuShalatSchema,
  wisKe24,
  selisihSchema,
  type JadwalFalak,
  type WaktuShalat,
} from '@/modules/falak/domain/digital-falak'
import { hitungWaktuShalat } from '@/modules/falak/domain/falak-calculation'

const API_BASE = 'https://www.digitalfalak.com'
export const STORAGE_LOKASI = 'lim_prayer_location'
const STORAGE_JADWAL = 'lim_prayer_jadwal'

export interface LokasiFalak {
  name: string
  latitude: number
  longitude: number
}

export const LOKASI_DEFAULT: LokasiFalak = {
  name: 'Markaz Lirboyo, Kediri',
  latitude: -7.818758,
  longitude: 111.993158,
}

export interface JadwalLengkap {
  ws: JadwalFalak
  wis: WaktuShalat
  /** Selisih WIB→WIS dari API (mis. "00:42:51"); absen pada cache lama */
  selisih?: string
  diambilPada: number
}

const cacheSchema = z.object({
  // Bentuk tersimpan = JadwalFalak hasil konversi (subuh), bukan bentuk mentah API (shubuh)
  ws: waktuShalatSchema.extend({ tanggal: z.string() }),
  wis: waktuShalatSchema,
  selisih: selisihSchema.optional(),
  diambilPada: z.number(),
  latitude: z.number(),
  longitude: z.number(),
})

export function bacaLokasi(): LokasiFalak {
  if (typeof window === 'undefined') return LOKASI_DEFAULT
  try {
    const raw = window.localStorage.getItem(STORAGE_LOKASI)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LokasiFalak>
      if (parsed.name && typeof parsed.latitude === 'number' && typeof parsed.longitude === 'number') {
        return { name: parsed.name, latitude: parsed.latitude, longitude: parsed.longitude }
      }
    }
  } catch (error) {
    console.error('[digital-falak] gagal membaca lokasi tersimpan', error)
  }
  return LOKASI_DEFAULT
}

export function simpanLokasi(loc: LokasiFalak): void {
  try {
    window.localStorage.setItem(STORAGE_LOKASI, JSON.stringify(loc))
  } catch (error) {
    console.error('[digital-falak] gagal menyimpan lokasi', error)
  }
}

export function hapusLokasi(): void {
  try {
    window.localStorage.removeItem(STORAGE_LOKASI)
  } catch (error) {
    console.error('[digital-falak] gagal menghapus lokasi', error)
  }
}

export async function deteksiLokasi(): Promise<LokasiFalak> {
  if (!navigator.geolocation) throw new Error('Browser Anda tidak mendukung deteksi lokasi')

  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 10_000,
      maximumAge: 600_000,
    })
  })

  const { latitude, longitude } = position.coords
  let name = 'Lokasi Saya'
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=id`,
      { headers: { Accept: 'application/json' } }
    )
    if (response.ok) {
      const geo = (await response.json()) as {
        address?: { city?: string; town?: string; village?: string; state?: string }
      }
      const address = geo.address
      name = [address?.city || address?.town || address?.village, address?.state]
        .filter(Boolean)
        .join(', ') || name
    }
  } catch (error) {
    console.error('[digital-falak] gagal reverse geocoding', error)
  }

  return { name, latitude, longitude }
}

type DataApiJadwal = z.infer<typeof jadwalApiSchema.shape.data>

function keWaktuShalat(data: Omit<DataApiJadwal, 'tanggal'>): WaktuShalat {
  return {
    imsak: data.imsak,
    subuh: data.shubuh,
    terbit: data.terbit,
    dzuhur: data.dzuhur,
    ashar: data.ashar,
    maghrib: data.maghrib,
    isya: data.isya,
  }
}

function keJadwalFalak(data: DataApiJadwal): JadwalFalak {
  return { tanggal: data.tanggal, ...keWaktuShalat(data) }
}

function pesanApi(payload: unknown, fallback: string): string {
  const message = (payload as { message?: unknown } | null)?.message
  return typeof message === 'string' ? message : fallback
}

const FETCH_TIMEOUT_MS = 10_000

async function ambilJson(url: string): Promise<unknown> {
  const response = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) })
  if (!response.ok) throw new Error(`Gagal mengambil jadwal (HTTP ${response.status})`)
  return response.json()
}

async function mintaJadwal(
  loc: LokasiFalak,
  tanggal: Date,
  standar: 'WS' | 'WIS',
  format: '12' | '24'
): Promise<{ jadwal: JadwalFalak; selisih?: string }> {
  const url = new URL(`${API_BASE}/api.php`)
  url.searchParams.set('tgl', String(tanggal.getDate()))
  url.searchParams.set('bln', String(tanggal.getMonth() + 1))
  url.searchParams.set('lat', String(loc.latitude))
  url.searchParams.set('lon', String(loc.longitude))
  url.searchParams.set('tz', String(-tanggal.getTimezoneOffset() / 60))
  url.searchParams.set('standar', standar)
  url.searchParams.set('format', format)

  const payload = await ambilJson(url.toString())
  const parsed = jadwalApiSchema.safeParse(payload)
  if (!parsed.success) throw new Error(pesanApi(payload, 'Format jadwal tidak valid'))

  return { jadwal: keJadwalFalak(parsed.data.data), selisih: parsed.data.data.selisih }
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

function menitKeSelisih(menit: number): string {
  const total = Math.round(menit * 60)
  const sign = total < 0 ? '-' : ''
  const abs = Math.abs(total)
  const h = Math.floor(abs / 3600)
  const m = Math.floor((abs % 3600) / 60)
  const s = abs % 60
  return `${sign}${pad2(h)}:${pad2(m)}:${pad2(s)}`
}

// Fallback lokal: hitung jadwal sendiri saat API eksternal gagal.
export function hitungJadwalLokal(loc: LokasiFalak, tanggal = new Date()): JadwalLengkap {
  const zonaWaktu = -tanggal.getTimezoneOffset() / 60
  const ws = hitungWaktuShalat({ tanggal, latitude: loc.latitude, longitude: loc.longitude, zonaWaktu, modeWaktu: 'standar' })
  const wis = hitungWaktuShalat({ tanggal, latitude: loc.latitude, longitude: loc.longitude, zonaWaktu, modeWaktu: 'istiwa' })
  const imsak = (t: string) => {
    const [h = 0, m = 0] = t.split(':').map(Number)
    const total = (h * 60 + m - 10 + 1440) % 1440
    return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`
  }
  const [dh = 0, dm = 0] = ws.dzuhur.split(':').map(Number)
  const selisih = menitKeSelisih(12 * 60 + 3 - (dh * 60 + dm))
  return {
    ws: { tanggal: String(tanggal.getDate()), imsak: imsak(ws.subuh), ...ws },
    wis: { imsak: imsak(wis.subuh), ...wis },
    selisih,
    diambilPada: Date.now(),
  }
}

export async function getJadwal(loc: LokasiFalak, tanggal = new Date()): Promise<JadwalLengkap> {
  try {
    const [hasilWs, hasilWis] = await Promise.all([
      mintaJadwal(loc, tanggal, 'WS', '24'),
      mintaJadwal(loc, tanggal, 'WIS', '12'),
    ])
    return {
      ws: hasilWs.jadwal,
      wis: wisKe24(hasilWis.jadwal, hasilWs.jadwal),
      selisih: hasilWis.selisih,
      diambilPada: Date.now(),
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error(`[digital-falak] API eksternal gagal, pakai hitung lokal: ${msg}`)
    return hitungJadwalLokal(loc, tanggal)
  }
}

// Jam berjalan saat ini digeser selisih WIB→WIS (format "H:MM:SS"), hasil "HH:MM:SS".
export function jamKini(d: Date, selisih?: string): string {
  const bagian = selisih?.split(':').map(Number) ?? []
  const ms = (((bagian[0] ?? 0) * 60 + (bagian[1] ?? 0)) * 60 + (bagian[2] ?? 0)) * 1000
  const t = new Date(d.getTime() + ms)
  return [t.getHours(), t.getMinutes(), t.getSeconds()]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

function hitungArahKiblat(loc: LokasiFalak): string {
  const toRad = (d: number) => (d * Math.PI) / 180
  const toDeg = (r: number) => (r * 180) / Math.PI
  const dLon = toRad(39.8262 - loc.longitude)
  const lat1 = toRad(loc.latitude)
  const lat2 = toRad(21.4225)
  const y = Math.sin(dLon)
  const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLon)
  const bearing = (toDeg(Math.atan2(y, x)) + 360) % 360
  return bearing.toFixed(2)
}

export async function getArahKiblat(loc: LokasiFalak): Promise<string> {
  try {
    const url = new URL(`${API_BASE}/api/kiblat.php`)
    url.searchParams.set('lat', String(loc.latitude))
    url.searchParams.set('lon', String(loc.longitude))

    const payload = await ambilJson(url.toString())
    const parsed = kiblatApiSchema.safeParse(payload)
    if (!parsed.success) throw new Error(pesanApi(payload, 'Format arah kiblat tidak valid'))

    return parsed.data.data.arah_kiblat
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error(`[digital-falak] API kiblat gagal, pakai hitung lokal: ${msg}`)
    return hitungArahKiblat(loc)
  }
}

export function simpanJadwalCache(loc: LokasiFalak, jadwal: JadwalLengkap): void {
  try {
    window.localStorage.setItem(
      STORAGE_JADWAL,
      JSON.stringify({ ...jadwal, latitude: loc.latitude, longitude: loc.longitude })
    )
  } catch (error) {
    console.error('[digital-falak] gagal menyimpan cache jadwal', error)
  }
}

export function bacaJadwalCache(loc: LokasiFalak): JadwalLengkap | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_JADWAL)
    if (!raw) return null

    const parsed = cacheSchema.safeParse(JSON.parse(raw) as unknown)
    if (!parsed.success) return null

    const cache = parsed.data
    if (cache.latitude !== loc.latitude || cache.longitude !== loc.longitude) return null
    // Cache hanya berlaku untuk hari yang sama — jadwal beda hari tidak valid
    if (new Date(cache.diambilPada).toDateString() !== new Date().toDateString()) return null

    return { ws: cache.ws, wis: cache.wis, selisih: cache.selisih, diambilPada: cache.diambilPada }
  } catch (error) {
    console.error('[digital-falak] gagal membaca cache jadwal', error)
    return null
  }
}
