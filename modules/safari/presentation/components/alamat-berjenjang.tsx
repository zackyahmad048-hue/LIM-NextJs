'use client'

import { useEffect, useId, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { FormAlert } from '@/components/forms/form-alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/forms/native-select'
import { FieldError } from '@/components/forms/action-form'
import { ambilWilayah, type Wilayah } from '../api/wilayah'

/** Mode form: berjenjang (dropdown) atau isian teks bebas. */
type ModeAlamat = 'memuat' | 'pilih' | 'manual'

const PESAN_GAGAL = 'Daftar wilayah gagal dimuat. Isi nama wilayah manual.'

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


  return (
    <div className="space-y-3 md:col-span-2">
      <p className="text-sm font-medium">Alamat</p>
      {sibuk && (
        <p role="status" className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          Memuat daftar wilayah…
        </p>
      )}
      {pesan ? <FormAlert message={pesan} /> : null}

      {mode === 'pilih' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={`${id}-provinsi`} className="block text-sm font-medium">
              Provinsi (bantu pilih, tidak disimpan)
            </label>
            <NativeSelect
              id={`${id}-provinsi`}
              value={provinsiId}
              onChange={(e) => void pilihProvinsi(e.target.value)}
              disabled={sibuk !== null}
            >
              <option value="">Pilih provinsi</option>
              {daftarProvinsi.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-kabupaten`} className="block text-sm font-medium">
              Kabupaten/Kota
            </label>
            <NativeSelect
              id={`${id}-kabupaten`}
              name="kabupatenKota"
              value={nilaiKabupaten}
              onChange={(e) => void pilihKabupaten(e.target.value)}
              disabled={!provinsiId || sibuk !== null}
            >
              <option value="">Pilih kabupaten/kota</option>
              {daftarKabupaten.map((k) => (
                <option key={k.id} value={k.name}>
                  {k.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError errors={errors} name="kabupatenKota" />
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-kecamatan`} className="block text-sm font-medium">
              Kecamatan
            </label>
            <NativeSelect
              id={`${id}-kecamatan`}
              name="kecamatan"
              value={nilaiKecamatan}
              onChange={(e) => void pilihKecamatan(e.target.value)}
              disabled={!nilaiKabupaten || sibuk !== null}
            >
              <option value="">Pilih kecamatan</option>
              {daftarKecamatan.map((k) => (
                <option key={k.id} value={k.name}>
                  {k.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError errors={errors} name="kecamatan" />
          </div>

          <div className="space-y-1">
            <label htmlFor={`${id}-desa`} className="block text-sm font-medium">
              Desa/Kelurahan
            </label>
            <NativeSelect
              id={`${id}-desa`}
              name="desaKelurahan"
              value={nilaiDesa}
              onChange={(e) => setNilaiDesa(e.target.value)}
              disabled={!nilaiKecamatan || sibuk !== null}
            >
              <option value="">Pilih desa/kelurahan</option>
              {daftarDesa.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError errors={errors} name="desaKelurahan" />
          </div>
        </div>
      )}

      {mode === 'manual' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={`${id}-kabupaten-manual`} className="block text-sm font-medium">
              Kabupaten/Kota
            </label>
            <Input
              id={`${id}-kabupaten-manual`}
              name="kabupatenKota"
              value={nilaiKabupaten}
              onChange={(e) => setNilaiKabupaten(e.target.value)}
              autoComplete="off"
            />
            <FieldError errors={errors} name="kabupatenKota" />
          </div>
          <div className="space-y-1">
            <label htmlFor={`${id}-kecamatan-manual`} className="block text-sm font-medium">
              Kecamatan
            </label>
            <Input
              id={`${id}-kecamatan-manual`}
              name="kecamatan"
              value={nilaiKecamatan}
              onChange={(e) => setNilaiKecamatan(e.target.value)}
              autoComplete="off"
            />
            <FieldError errors={errors} name="kecamatan" />
          </div>
          <div className="space-y-1">
            <label htmlFor={`${id}-desa-manual`} className="block text-sm font-medium">
              Desa/Kelurahan
            </label>
            <Input
              id={`${id}-desa-manual`}
              name="desaKelurahan"
              value={nilaiDesa}
              onChange={(e) => setNilaiDesa(e.target.value)}
              autoComplete="off"
            />
            <FieldError errors={errors} name="desaKelurahan" />
          </div>
        </div>
      )}


      {/* variant="link" (components/ui, tidak boleh diedit) membawa text-primary yang
          redup di dark mode; override text-primary-text di tiap pemanggilan. */}
      <div className="flex flex-wrap gap-2">
        {mode === 'pilih' && (
          <Button type="button" variant="link" onClick={isiManual} className="min-h-11 px-0 text-sm text-primary-text">
            Isi manual
          </Button>
        )}
        {mode === 'manual' && daftarProvinsi.length > 0 && (
          <Button type="button" variant="link" onClick={pilihDariDaftar} className="min-h-11 px-0 text-sm text-primary-text">
            Pilih dari daftar wilayah
          </Button>
        )}
      </div>
    </div>
  )
}
