'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type DelegasiPilihan = { id: string; namaDelegasi: string }

type JurnalFormProps = {
  tanggal: Date
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  delegasi: DelegasiPilihan[]
}

const inputClass = 'w-full border rounded px-2 py-1 text-sm disabled:bg-muted disabled:text-muted-foreground'

function FieldCheckbox({
  name,
  label,
  onChange,
}: {
  name: string
  label: string
  onChange?: (checked: boolean) => void
}) {
  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" name={name} onChange={(e) => onChange?.(e.target.checked)} className="h-4 w-4 rounded border" />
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

// Komplemen jurnal harian untuk delegasi yang sudah terdaftar.
// Input kondisional hanya aktif bila checklist kegiatannya dicentang;
// input tanpa checklist selalu wajib diisi.
export function JurnalForm({ tanggal, action, delegasi }: JurnalFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)
  const [kultumOn, setKultumOn] = useState(false)
  const [muasyarohOn, setMuasyarohOn] = useState(false)
  const [tpqOn, setTpqOn] = useState(false)
  const [ngajiOn, setNgajiOn] = useState(false)
  const [kuliahOn, setKuliahOn] = useState(false)
  const [ziarahOn, setZiarahOn] = useState(false)
  const [baktiOn, setBaktiOn] = useState(false)

  const inputTanggal = new Date(tanggal).toISOString().split('T')[0]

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

        <Box title="Delegasi">
          <select name="delegasiId" required defaultValue="" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="" disabled>Pilih delegasi</option>
            {delegasi.map((d) => (
              <option key={d.id} value={d.id}>{d.namaDelegasi}</option>
            ))}
          </select>
        </Box>

        <Box title="A. Kegiatan Prioritas">
          <FieldCheckbox name="kultum.dilaksanakan" label="Kultum" onChange={setKultumOn} />
          <input type="text" name="kultum.isi" required={kultumOn} disabled={!kultumOn} placeholder="Materi kultum apa?" className={inputClass} />
          <FieldCheckbox name="muasyaroh.dilaksanakan" label="Muasyaroh" onChange={setMuasyarohOn} />
          <input type="text" name="muasyaroh.catatan" required={muasyarohOn} disabled={!muasyarohOn} placeholder="Muasyaroh/anj angsana ke rumah siapa?" className={inputClass} />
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
          <FieldCheckbox name="tpq.dilaksanakan" label="Mengajar TPQ" onChange={setTpqOn} />
          <div className="grid sm:grid-cols-2 gap-3">
            <input type="text" name="tpq.pelajaran" required={tpqOn} disabled={!tpqOn} placeholder="Materi TPQ" className={inputClass} />
            <input type="number" name="tpq.jumlahSantri" required={tpqOn} disabled={!tpqOn} min="0" placeholder="Jumlah santri TPQ" className={inputClass} />
          </div>
          <FieldCheckbox name="ngajiKuping.dilaksanakan" label="Ngaji Kuping" onChange={setNgajiOn} />
          <input type="text" name="ngajiKuping.materi" required={ngajiOn} disabled={!ngajiOn} placeholder="Materi ngaji kuping" className={inputClass} />
          <FieldCheckbox name="kuliahSubuh.dilaksanakan" label="Kuliah Shubuh" onChange={setKuliahOn} />
          <input type="text" name="kuliahSubuh.isi" required={kuliahOn} disabled={!kuliahOn} placeholder="Materi kuliah shubuh" className={inputClass} />
          <FieldCheckbox name="ziarah.dilaksanakan" label="Ziarah Makam" onChange={setZiarahOn} />
          <input type="text" name="ziarah.catatan" required={ziarahOn} disabled={!ziarahOn} placeholder="Ke makam siapa dan kapan?" className={inputClass} />
          <FieldCheckbox name="bakti.dilaksanakan" label="Bakti Sosial" onChange={setBaktiOn} />
          <input type="text" name="bakti.catatan" required={baktiOn} disabled={!baktiOn} placeholder="Bentuk bakti sosial" className={inputClass} />
          <label className="block space-y-1">
            <span className="text-sm font-medium">Kegiatan Positif Lain</span>
            <input type="text" name="kegiatanPositifLain" required className={inputClass} />
          </label>
        </Box>

        <Box title="C. Lain-lain">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Kendala</span>
            <textarea name="kendala.catatan" required placeholder="Kendala yang dihadapi" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium">Catatan</span>
            <textarea name="catatanUmum" required placeholder="Catatan lain" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
          </label>
        </Box>

        <Button type="submit" disabled={pending}>{pending ? 'Mengirim...' : 'Kirim Jurnal'}</Button>
      </form>
    </>
  )
}
