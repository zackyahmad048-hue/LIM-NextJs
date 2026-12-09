'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { UNIT_PONDOK_OPTIONS } from '@/modules/fresh-start/domain/jurnal.schema'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }

type DelegasiFormProps = {
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  panitia: PanitiaPilihan[]
}

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2 text-sm'

// Profil delegasi: diisi sekali saat delegasi dibuat/didaftarkan.
export function DelegasiForm({ action, panitia }: DelegasiFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)
  const [jenisPondok, setJenisPondok] = useState('')

  const handleSubmit = async (formData: FormData) => {
    setPending(true)
    const result = await action(state, formData)
    setState(result)
    setPending(false)
  }

  const fieldErrors = state.errors ? Object.values(state.errors).flat() : []

  return (
    <form action={handleSubmit} className="space-y-3">
      {state.message && (
        <div className={`rounded-md p-3 text-sm ${state.ok ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
          {state.ok ? state.message : [state.message, ...fieldErrors].join(' ')}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-sm font-medium">Nama Delegasi</span>
          <input type="text" name="namaDelegasi" required placeholder="Sentence case, mis. Ahmad santoso" className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Safari Daerah (Wilayah/Cabang)</span>
          <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
            <option value="" disabled>Pilih safari daerah</option>
            {panitia.map((item) => (
              <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Asal Daerah (Kota/Kabupaten)</span>
          <input type="text" name="asalDaerah" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Kamar</span>
          <input type="text" name="kamar" required placeholder="Huruf besar + nomor, mis. A3" className={inputClass} />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium">Pondok</span>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input type="radio" name="jenisPondok" value="INDUK" required checked={jenisPondok === 'INDUK'} onChange={(e) => setJenisPondok(e.target.value)} className="h-4 w-4" />
            <span className="text-sm">Induk</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="jenisPondok" value="UNIT" checked={jenisPondok === 'UNIT'} onChange={(e) => setJenisPondok(e.target.value)} className="h-4 w-4" />
            <span className="text-sm">Unit</span>
          </label>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {jenisPondok === 'INDUK' && (
          <label className="block space-y-1">
            <span className="text-sm font-medium">Himpunan Pelajar</span>
            <input type="text" name="himpunanPelajar" required placeholder="Huruf besar, mis. PPHMC" className={inputClass} />
          </label>
        )}
        {jenisPondok === 'UNIT' && (
          <label className="block space-y-1">
            <span className="text-sm font-medium">Unit</span>
            <select name="unitPondok" required defaultValue="" className={inputClass}>
              <option value="" disabled>Pilih unit</option>
              {UNIT_PONDOK_OPTIONS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block space-y-1">
          <span className="text-sm font-medium">Titik Mukim</span>
          <input type="text" name="titikMukim" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Titik Dakwah</span>
          <input type="text" name="titikDakwah" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Dusun</span>
          <input type="text" name="dusun" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">RT/RW</span>
          <input type="text" name="rtRw" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Desa/Kelurahan</span>
          <input type="text" name="desa" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Kecamatan</span>
          <input type="text" name="kecamatan" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Kabupaten/Kota</span>
          <input type="text" name="kabupatenKota" required className={inputClass} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Mediator</span>
          <input type="text" name="namaMediator" required className={inputClass} />
        </label>
      </div>
      <Button type="submit" disabled={pending || panitia.length === 0}>
        {pending ? 'Menyimpan...' : 'Simpan Delegasi'}
      </Button>
    </form>
  )
}
