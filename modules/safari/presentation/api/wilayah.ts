// modules/safari/presentation/api/wilayah.ts
// Client-side daftar wilayah Indonesia.
//
// Sumber: API statis emsifa v2 (https://www.emsifa.com/api-wilayah-indonesia).
// Dipilih karena JSON statis hierarchical (provinsi -> kabupaten/kota -> kecamatan ->
// desa/kelurahan), tanpa API key, tanpa rate limit, dan CORS aktif sehingga bisa
// diambil langsung dari browser tanpa proxy server.
// Host dipin whitelist eksplisit; proyek ini belum memakai CSP connect-src.

const BASE_WILAYAH = 'https://www.emsifa.com/api-wilayah-indonesia/v2'

/** Host yang boleh dipanggil. */
const HOST_DIIZINKAN = new Set(['www.emsifa.com'])

/** Batas waktu satu permintaan (detik). */
const TIMEOUT_MS = 8000

export type Wilayah = { id: string; name: string }

/** Cache per sesi browser: url -> daftar wilayah. */
const cache = new Map<string, Wilayah[]>()

/**
 * Ambil daftar wilayah. Mengembalikan null bila API gagal atau lambat supaya
 * pemanggil bisa beralih ke input teks manual.
 */
export async function ambilWilayah(path: string): Promise<Wilayah[] | null> {
  const url = `${BASE_WILAYAH}/${path}`
  const tersimpan = cache.get(url)
  if (tersimpan) return tersimpan

  let target: URL
  try {
    target = new URL(url)
  } catch {
    return null
  }
  if (!HOST_DIIZINKAN.has(target.hostname)) return null

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const respons = await fetch(target, { signal: controller.signal })
    if (!respons.ok) return null
    const body = (await respons.json()) as { data?: { id?: unknown; name?: unknown }[] }
    const daftar = (body.data ?? [])
      .filter((item) => typeof item.id === 'string' && typeof item.name === 'string')
      .map((item) => ({ id: item.id as string, name: item.name as string }))
    cache.set(url, daftar)
    return daftar
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
