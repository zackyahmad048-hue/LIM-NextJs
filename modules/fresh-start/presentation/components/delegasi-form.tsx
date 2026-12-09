'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }

type DelegasiFormProps = {
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  panitia: PanitiaPilihan[]
}

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2 text-sm'

export function DelegasiForm({ action, panitia }: DelegasiFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)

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
        <input type="text" name="namaDelegasi" required placeholder="Nama delegasi" className={inputClass} />
        <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
          <option value="" disabled>Pilih panitia safari daerah</option>
          {panitia.map((item) => (
            <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
          ))}
        </select>
        <input type="text" name="titikDakwah" required placeholder="Titik dakwah (mis. Masjid Nurul Huda)" className={inputClass} />
        <input type="text" name="titikMukim" required placeholder="Titik mukim (mis. Rumah mediator)" className={inputClass} />
        <input type="text" name="namaMediator" required placeholder="Nama mediator" className={inputClass} />
      </div>
      <Button type="submit" disabled={pending || panitia.length === 0}>
        {pending ? 'Menyimpan...' : 'Tambah Delegasi'}
      </Button>
    </form>
  )
}
