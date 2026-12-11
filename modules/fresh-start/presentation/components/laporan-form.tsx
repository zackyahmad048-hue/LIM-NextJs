'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/forms/action-form'
import type { FieldDef } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }

type LaporanFormProps = {
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  fields: FieldDef[]
  panitia: PanitiaPilihan[]
  nomor: number
  periode?: string
  initialValues?: Record<string, string | number | null>
  initialPanitiaId?: string
}

export function LaporanForm({ action, fields, panitia, nomor, periode, initialValues, initialPanitiaId }: LaporanFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)
  const [panitiaId, setPanitiaId] = useState(initialPanitiaId ?? '')
  const [periodeValue, setPeriodeValue] = useState(periode ?? '')

  const handleSubmit = async (formData: FormData) => {
    setPending(true)
    const result = await action(state, formData)
    setState(result)
    setPending(false)
  }

  const handleKirim = async () => {
    if (!panitiaId || !periodeValue) {
      setState({ ok: false, message: 'Pilih panitia dan isi periode, simpan draft terlebih dahulu.' })
      return
    }
    setPending(true)
    const response = await fetch(`/api/fresh/laporan/${nomor}/kirim`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ panitiaSafariDaerahId: panitiaId, periode: periodeValue }),
    })
    if (!response.ok) {
      setPending(false)
      return
    }
    window.location.reload()
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div aria-live="polite">
        {state.message && (
          <p className={state.ok ? 'rounded-md bg-success/10 p-2 text-sm text-success' : 'rounded-md bg-destructive/10 p-2 text-sm text-destructive'}>
            {state.message}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="panitiaSafariDaerahId" className="text-sm font-medium">Panitia Safari Daerah</label>
          <select id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" required value={panitiaId} onChange={(e) => setPanitiaId(e.target.value)} className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="">Pilih panitia</option>
            {panitia.map((item) => (
              <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
        </div>
        <div className="space-y-1">
          <label htmlFor="periode" className="text-sm font-medium">Periode</label>
          <input id="periode" name="periode" required placeholder="mis. 1448H" value={periodeValue} onChange={(e) => setPeriodeValue(e.target.value)} className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" />
          <FieldError errors={state.errors} name="periode" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-1">
            <label htmlFor={field.name} className="text-sm font-medium">{field.label}</label>
            {field.kind === 'number' ? (
              <input
                id={field.name}
                name={field.name}
                type="number"
                min={0}
                defaultValue={initialValues?.[field.name] ?? 0}
                className="w-full rounded-md border bg-transparent px-3 py-2 text-sm"
              />
            ) : (
              <textarea
                id={field.name}
                name={field.name}
                defaultValue={initialValues?.[field.name] ?? ''}
                rows={2}
                className="w-full rounded-md border bg-transparent px-3 py-2 text-sm"
              />
            )}
            <FieldError errors={state.errors} name={field.name} />
          </div>
        ))}
      </div>

      <input type="hidden" name="status" value="DRAFT" />

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>{pending ? 'Menyimpan…' : 'Simpan Draft'}</Button>
        <Button type="button" variant="outline" onClick={handleKirim} disabled={pending}>
          Kirim
        </Button>
      </div>
    </form>
  )
}