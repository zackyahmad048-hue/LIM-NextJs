'use client'

import { useEffect, useId, useState } from 'react'
import { ambilWilayah, type Wilayah } from '../api/wilayah'

/** Mode form: berjenjang (dropdown) atau isian teks bebas. */
type ModeAlamat = 'memuat' | 'pilih' | 'manual'

const PESAN_GAGAL = 'Daftar wilayah gagal dimuat. Isi nama wilayah manual.'
const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

/**
 * Alamat delegasi berjenjang: Provinsi (bantu pilih, tidak disimpan) ->
 * Kabupaten/Kota -> Kecamatan -> Desa/Kelurahan. Yang disimpan hanya nama teks
 * pada tiga kolom terakhir. Bila API wilayah gagal atau lambat, komponen
 * beralih ke input teks manual agar pendaftaran tidak macet.
 */
export function AlamatBerjenjang({
  defaultKabupatenKota,
  defaultKecamatan,
  defaultDesaKelurahan,
  errors,
}: {
  defaultKabupatenKota?: string
  defaultKecamatan?: string
  defaultDesaKelurahan?: string
  errors?: Record<string, string[]>
}) {
  const id = useId()
  const adaNilaiLama = Boolean(defaultKabupatenKota || defaultKecamatan || defaultDesaKelurahan)

  const [mode, setMode] = useState<ModeAlamat>('memuat')
  const [pesan, setPesan] = useState<string | null>(null)
  const [sibuk, setSibuk] = useState<string | null>(null)
  const [daftarProvinsi, setDaftarProvinsi] = useState<Wilayah[]>([])
  const [daftarKabupaten, setDaftarKabupaten] = useState<Wilayah[]>([])
  const [daftarKecamatan, setDaftarKecamatan] = useState<Wilayah[]>([])
  const [daftarDesa, setDaftarDesa] = useState<Wilayah[]>([])
  const [provinsiId, setProvinsiId] = useState('')
  const [nilaiKabupaten, setNilaiKabupaten] = useState(defaultKabupatenKota ?? '')
  const [nilaiKecamatan, setNilaiKecamatan] = useState(defaultKecamatan ?? '')
  const [nilaiDesa, setNilaiDesa] = useState(defaultDesaKelurahan ?? '')

  useEffect(() => {
    let dibatalkan = false
    void (async () => {
      setSibuk('provinsi')
      const daftar = await ambilWilayah('provinces.json')
      if (dibatalkan) return
      setSibuk(null)
      if (!daftar || daftar.length === 0) {
        setMode('manual')
        setPesan(PESAN_GAGAL)
        return
      }
      setDaftarProvinsi(daftar)
      setMode(adaNilaiLama ? 'manual' : 'pilih')
    })()
    return () => {
      dibatalkan = true
    }
  }, [adaNilaiLama])

  const fallback = () => {
    setMode('manual')
    setPesan(PESAN_GAGAL)
  }

  const pilihProvinsi = async (nilai: string) => {
    setProvinsiId(nilai)
    setDaftarKabupaten([])
    setDaftarKecamatan([])
    setDaftarDesa([])
    setNilaiKabupaten('')
    setNilaiKecamatan('')
    setNilaiDesa('')
    if (!nilai) return
    setSibuk('kabupaten')
    const daftar = await ambilWilayah(`regencies/${nilai}.json`)
    setSibuk(null)
    if (!daftar) {
      fallback()
      return
    }
    setDaftarKabupaten(daftar)
  }

  const pilihKabupaten = async (nilai: string) => {
    setDaftarKecamatan([])
    setDaftarDesa([])
    setNilaiKecamatan('')
    setNilaiDesa('')
    setNilaiKabupaten(nilai)
    if (!nilai) return
    // Opsi menyimpan nama (yang disimpan ke DB); endpoint API butuh kode wilayah.
    const kode = daftarKabupaten.find((k) => k.name === nilai)?.id
    if (!kode) return
    setSibuk('kecamatan')
    const daftar = await ambilWilayah(`districts/${kode}.json`)
    setSibuk(null)
    if (!daftar) {
      fallback()
      return
    }
    setDaftarKecamatan(daftar)
  }

  const pilihKecamatan = async (nilai: string) => {
    setDaftarDesa([])
    setNilaiDesa('')
    setNilaiKecamatan(nilai)
    if (!nilai) return
    const kode = daftarKecamatan.find((k) => k.name === nilai)?.id
    if (!kode) return
    setSibuk('desa')
    const daftar = await ambilWilayah(`villages/${kode}.json`)
    setSibuk(null)
    if (!daftar) {
      fallback()
      return
    }
    setDaftarDesa(daftar)
  }

  const isiManual = () => {
    setMode('manual')
    setPesan('Isi nama wilayah secara manual.')
  }

  const pilihDariDaftar = () => {
    setNilaiKabupaten('')
    setNilaiKecamatan('')
    setNilaiDesa('')
    setProvinsiId('')
    setPesan(null)
    setMode('pilih')
  }

  const error = (nama: string) => errors?.[nama]?.[0]

  return (
    <div className="space-y-2 sm:col-span-2">
      <p className="text-sm font-medium">Alamat</p>
      {sibuk && (
        <p role="status" className="text-xs text-muted-foreground">
          Memuat daftar wilayah…
        </p>
      )}
      {pesan && (
        <p role="alert" className="text-xs text-destructive">
          {pesan}
        </p>
      )}

      {mode === 'pilih' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={`${id}-provinsi`} className="text-sm">
              Provinsi (bantu pilih, tidak disimpan)
            </label>
            <select
              id={`${id}-provinsi`}
              value={provinsiId}
              onChange={(e) => void pilihProvinsi(e.target.value)}
              disabled={sibuk !== null}
              className={inputClass}
            >
              <option value="">Pilih provinsi</option>
              {daftarProvinsi.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-kabupaten`} className="text-sm">
              Kabupaten/Kota
            </label>
            <select
              id={`${id}-kabupaten`}
              name="kabupatenKota"
              value={nilaiKabupaten}
              onChange={(e) => void pilihKabupaten(e.target.value)}
              disabled={!provinsiId || sibuk === 'kabupaten'}
              className={inputClass}
            >
              <option value="">Pilih kabupaten/kota</option>
              {daftarKabupaten.map((k) => (
                <option key={k.id} value={k.name}>
                  {k.name}
                </option>
              ))}
            </select>
            {error('kabupatenKota') && (
              <p className="text-xs text-destructive">{error('kabupatenKota')}</p>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-kecamatan`} className="text-sm">
              Kecamatan
            </label>
            <select
              id={`${id}-kecamatan`}
              name="kecamatan"
              value={nilaiKecamatan}
              onChange={(e) => void pilihKecamatan(e.target.value)}
              disabled={!nilaiKabupaten || sibuk === 'kecamatan'}
              className={inputClass}
            >
              <option value="">Pilih kecamatan</option>
              {daftarKecamatan.map((k) => (
                <option key={k.id} value={k.name}>
                  {k.name}
                </option>
              ))}
            </select>
            {error('kecamatan') && <p className="text-xs text-destructive">{error('kecamatan')}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-desa`} className="text-sm">
              Desa/Kelurahan
            </label>
            <select
              id={`${id}-desa`}
              name="desaKelurahan"
              value={nilaiDesa}
              onChange={(e) => setNilaiDesa(e.target.value)}
              disabled={!nilaiKecamatan || sibuk === 'desa'}
              className={inputClass}
            >
              <option value="">Pilih desa/kelurahan</option>
              {daftarDesa.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
            {error('desaKelurahan') && (
              <p className="text-xs text-destructive">{error('desaKelurahan')}</p>
            )}
          </div>
        </div>
      )}

      {mode === 'manual' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={`${id}-kabupaten-manual`} className="text-sm">
              Kabupaten/Kota
            </label>
            <input
              id={`${id}-kabupaten-manual`}
              name="kabupatenKota"
              value={nilaiKabupaten}
              onChange={(e) => setNilaiKabupaten(e.target.value)}
              className={inputClass}
            />
            {error('kabupatenKota') && (
              <p className="text-xs text-destructive">{error('kabupatenKota')}</p>
            )}
          </div>
          <div className="space-y-1">
            <label htmlFor={`${id}-kecamatan-manual`} className="text-sm">
              Kecamatan
            </label>
            <input
              id={`${id}-kecamatan-manual`}
              name="kecamatan"
              value={nilaiKecamatan}
              onChange={(e) => setNilaiKecamatan(e.target.value)}
              className={inputClass}
            />
            {error('kecamatan') && <p className="text-xs text-destructive">{error('kecamatan')}</p>}
          </div>
          <div className="space-y-1">
            <label htmlFor={`${id}-desa-manual`} className="text-sm">
              Desa/Kelurahan
            </label>
            <input
              id={`${id}-desa-manual`}
              name="desaKelurahan"
              value={nilaiDesa}
              onChange={(e) => setNilaiDesa(e.target.value)}
              className={inputClass}
            />
            {error('desaKelurahan') && (
              <p className="text-xs text-destructive">{error('desaKelurahan')}</p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 text-sm">
        {mode === 'pilih' && (
          <button type="button" onClick={isiManual} className="text-primary hover:underline">
            Isi manual
          </button>
        )}
        {mode === 'manual' && daftarProvinsi.length > 0 && (
          <button type="button" onClick={pilihDariDaftar} className="text-primary hover:underline">
            Pilih dari daftar wilayah
          </button>
        )}
      </div>
    </div>
  )
}
