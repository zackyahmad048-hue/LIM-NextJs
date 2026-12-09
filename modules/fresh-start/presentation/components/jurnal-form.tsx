'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { UNIT_PONDOK_OPTIONS } from '@/modules/fresh-start/domain/jurnal.schema'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }

type DelegasiPilihan = {
  id: string
  namaDelegasi: string
  panitiaSafariDaerahId: string
  asalDaerah: string | null
  jenisPondok: 'INDUK' | 'UNIT' | null
  himpunanPelajar: string | null
  unitPondok: string | null
  kamar: string | null
  titikDakwah: string
  titikMukim: string
  dusun: string | null
  rtRw: string | null
  desa: string | null
  kecamatan: string | null
  kabupatenKota: string | null
  namaMediator: string
}

type JurnalFormProps = {
  tanggal: Date
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  delegasi: DelegasiPilihan[]
  panitia: PanitiaPilihan[]
}

type ProfilState = {
  namaDelegasi: string
  panitiaSafariDaerahId: string
  asalDaerah: string
  jenisPondok: '' | 'INDUK' | 'UNIT'
  himpunanPelajar: string
  unitPondok: string
  kamar: string
  titikDakwah: string
  titikMukim: string
  dusun: string
  rtRw: string
  desa: string
  kecamatan: string
  kabupatenKota: string
  namaMediator: string
}

const profilKosong: ProfilState = {
  namaDelegasi: '',
  panitiaSafariDaerahId: '',
  asalDaerah: '',
  jenisPondok: '',
  himpunanPelajar: '',
  unitPondok: '',
  kamar: '',
  titikDakwah: '',
  titikMukim: '',
  dusun: '',
  rtRw: '',
  desa: '',
  kecamatan: '',
  kabupatenKota: '',
  namaMediator: '',
}

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2 text-sm'

function FieldCheckbox({ name, label }: { name: string; label: string }) {
  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" name={name} className="h-4 w-4 rounded border" />
      <span className="text-sm">{label}</span>
    </label>
  )
}

function Box({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="border rounded-lg p-4 space-y-3">
      <h4 className="font-medium text-sm">{title}</h4>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

export function JurnalForm({ tanggal, action, delegasi, panitia }: JurnalFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)
  const [delegasiId, setDelegasiId] = useState('')
  const [profil, setProfil] = useState<ProfilState>(profilKosong)

  const inputTanggal = new Date(tanggal).toISOString().split('T')[0]

  const pilihDelegasi = (id: string) => {
    setDelegasiId(id)
    const found = delegasi.find((d) => d.id === id)
    if (!found) {
      setProfil(profilKosong)
      return
    }
    setProfil({
      namaDelegasi: found.namaDelegasi,
      panitiaSafariDaerahId: found.panitiaSafariDaerahId,
      asalDaerah: found.asalDaerah ?? '',
      jenisPondok: found.jenisPondok ?? '',
      himpunanPelajar: found.himpunanPelajar ?? '',
      unitPondok: found.unitPondok ?? '',
      kamar: found.kamar ?? '',
      titikDakwah: found.titikDakwah,
      titikMukim: found.titikMukim,
      dusun: found.dusun ?? '',
      rtRw: found.rtRw ?? '',
      desa: found.desa ?? '',
      kecamatan: found.kecamatan ?? '',
      kabupatenKota: found.kabupatenKota ?? '',
      namaMediator: found.namaMediator,
    })
  }

  const setField = (key: keyof ProfilState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setProfil((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (formData: FormData) => {
    setPending(true)
    const result = await action(state, formData)
    setState(result)
    setPending(false)
  }

  return (
    <>
      {state.message && (
        <div className={`rounded-md p-3 text-sm ${state.ok ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
          {state.ok ? state.message : [state.message, ...(state.errors ? Object.values(state.errors).flat() : [])].join(' ')}
        </div>
      )}
      <form action={handleSubmit} className="space-y-6">
        <input type="hidden" name="tanggal" value={inputTanggal} />

        <Box title="Profil Delegasi">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-sm font-medium">Delegasi</span>
              <select name="delegasiId" value={delegasiId} onChange={(e) => pilihDelegasi(e.target.value)} className={inputClass}>
                <option value="">— Delegasi baru —</option>
                {delegasi.map((d) => (
                  <option key={d.id} value={d.id}>{d.namaDelegasi}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Safari Daerah (Wilayah/Cabang)</span>
              <select
                name="panitiaSafariDaerahId"
                required={!delegasiId}
                disabled={Boolean(delegasiId)}
                value={profil.panitiaSafariDaerahId}
                onChange={setField('panitiaSafariDaerahId')}
                className={inputClass}
              >
                <option value="" disabled>Pilih safari daerah</option>
                {panitia.map((item) => (
                  <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Nama Delegasi</span>
              <input type="text" name="namaDelegasi" required value={profil.namaDelegasi} onChange={setField('namaDelegasi')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Asal Daerah (Kota/Kabupaten)</span>
              <input type="text" name="asalDaerah" value={profil.asalDaerah} onChange={setField('asalDaerah')} className={inputClass} />
            </label>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium">Pondok</span>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="jenisPondok" value="INDUK" checked={profil.jenisPondok === 'INDUK'} onChange={setField('jenisPondok')} className="h-4 w-4" />
                <span className="text-sm">Induk</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="jenisPondok" value="UNIT" checked={profil.jenisPondok === 'UNIT'} onChange={setField('jenisPondok')} className="h-4 w-4" />
                <span className="text-sm">Unit</span>
              </label>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {profil.jenisPondok === 'INDUK' && (
              <label className="block space-y-1">
                <span className="text-sm font-medium">Himpunan Pelajar</span>
                <input type="text" name="himpunanPelajar" required value={profil.himpunanPelajar} onChange={setField('himpunanPelajar')} placeholder="Huruf besar, mis. PPHMC" className={inputClass} />
              </label>
            )}
            {profil.jenisPondok === 'UNIT' && (
              <label className="block space-y-1">
                <span className="text-sm font-medium">Unit</span>
                <select name="unitPondok" required value={profil.unitPondok} onChange={setField('unitPondok')} className={inputClass}>
                  <option value="" disabled>Pilih unit</option>
                  {UNIT_PONDOK_OPTIONS.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </label>
            )}
            <label className="block space-y-1">
              <span className="text-sm font-medium">Kamar</span>
              <input type="text" name="kamar" value={profil.kamar} onChange={setField('kamar')} placeholder="Huruf besar + nomor, mis. A3" className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Titik Mukim</span>
              <input type="text" name="titikMukim" required value={profil.titikMukim} onChange={setField('titikMukim')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Titik Dakwah</span>
              <input type="text" name="titikDakwah" required value={profil.titikDakwah} onChange={setField('titikDakwah')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Dusun</span>
              <input type="text" name="dusun" value={profil.dusun} onChange={setField('dusun')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">RT/RW</span>
              <input type="text" name="rtRw" value={profil.rtRw} onChange={setField('rtRw')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Desa/Kelurahan</span>
              <input type="text" name="desa" value={profil.desa} onChange={setField('desa')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Kecamatan</span>
              <input type="text" name="kecamatan" value={profil.kecamatan} onChange={setField('kecamatan')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Kabupaten/Kota</span>
              <input type="text" name="kabupatenKota" value={profil.kabupatenKota} onChange={setField('kabupatenKota')} className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Mediator</span>
              <input type="text" name="namaMediator" required value={profil.namaMediator} onChange={setField('namaMediator')} className={inputClass} />
            </label>
          </div>
        </Box>

        <Box title="A. Kegiatan Prioritas">
          <FieldCheckbox name="kultum.dilaksanakan" label="Kultum" />
          <input type="text" name="kultum.isi" placeholder="Materi kultum apa?" className="w-full border rounded px-2 py-1 text-sm" />
          <FieldCheckbox name="muasyaroh.dilaksanakan" label="Muasyaroh" />
          <input type="text" name="muasyaroh.catatan" placeholder="Muasyaroh/anj angsana ke rumah siapa?" className="w-full border rounded px-2 py-1 text-sm" />
        </Box>

        <Box title="B. Kegiatan Penunjang">
          <div className="space-y-2">
            <span className="text-sm font-medium">Menjadi Imam Shalat</span>
            <div className="grid grid-cols-3 gap-4">
              <FieldCheckbox name="imam.subuh" label="Shubuh" />
              <FieldCheckbox name="imam.dzuhur" label="Dzuhur" />
              <FieldCheckbox name="imam.ashar" label="Ashar" />
              <FieldCheckbox name="imam.maghrib" label="Maghrib" />
              <FieldCheckbox name="imam.isya" label="Isya'" />
            </div>
          </div>
          <FieldCheckbox name="tarawih.dilaksanakan" label="Imam Tarawih" />
          <FieldCheckbox name="tpq.dilaksanakan" label="Mengajar TPQ" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input type="text" name="tpq.pelajaran" placeholder="Materi TPQ" className="border rounded px-2 py-1 text-sm" />
            <input type="number" name="tpq.jumlahSantri" min="0" placeholder="Jumlah santri TPQ" className="border rounded px-2 py-1 text-sm" />
          </div>
          <FieldCheckbox name="ngajiKuping.dilaksanakan" label="Ngaji Kuping" />
          <input type="text" name="ngajiKuping.materi" placeholder="Materi ngaji kuping" className="w-full border rounded px-2 py-1 text-sm" />
          <FieldCheckbox name="kuliahSubuh.dilaksanakan" label="Kuliah Shubuh" />
          <input type="text" name="kuliahSubuh.isi" placeholder="Materi kuliah shubuh" className="w-full border rounded px-2 py-1 text-sm" />
          <FieldCheckbox name="ziarah.dilaksanakan" label="Ziarah Makam" />
          <input type="text" name="ziarah.catatan" placeholder="Ke makam siapa dan kapan?" className="w-full border rounded px-2 py-1 text-sm" />
          <FieldCheckbox name="bakti.dilaksanakan" label="Bakti Sosial" />
          <input type="text" name="bakti.catatan" placeholder="Bentuk bakti sosial" className="w-full border rounded px-2 py-1 text-sm" />
          <label className="block space-y-1">
            <span className="text-sm font-medium">Kegiatan Positif Lain</span>
            <input type="text" name="kegiatanPositifLain" className="w-full border rounded px-2 py-1 text-sm" />
          </label>
        </Box>

        <Box title="C. Lain-lain">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Kendala</span>
            <textarea name="kendala.catatan" placeholder="Kendala yang dihadapi" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium">Catatan</span>
            <textarea name="catatanUmum" placeholder="Catatan lain" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
          </label>
        </Box>

        <Button type="submit" disabled={pending}>{pending ? 'Mengirim...' : 'Kirim Jurnal'}</Button>
      </form>
    </>
  )
}
