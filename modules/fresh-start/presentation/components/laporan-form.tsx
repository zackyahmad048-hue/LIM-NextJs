'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/forms/action-form'
import type { FieldDef } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }

export function LaporanForm({
  action,
  fields,
  panitia,
}: {
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  fields: FieldDef[]
  panitia: PanitiaPilihan[]
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false })

  return (
    <form action={formAction} className="space-y-5">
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
          <select id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" required className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="">Pilih panitia</option>
            {panitia.map((item) => (
              <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
        </div>
        <div className="space-y-1">
          <label htmlFor="periode" className="text-sm font-medium">Periode</label>
          <input id="periode" name="periode" required placeholder="mis. 1448H" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" />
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
                defaultValue={0}
                className="w-full rounded-md border bg-transparent px-3 py-2 text-sm"
              />
            ) : (
              <textarea
                id={field.name}
                name={field.name}
                rows={2}
                className="w-full rounded-md border bg-transparent px-3 py-2 text-sm"
              />
            )}
            <FieldError errors={state.errors} name={field.name} />
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <label htmlFor="status" className="text-sm font-medium">Status</label>
        <select id="status" name="status" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
          <option value="DRAFT">Draft</option>
          <option value="DIKIRIM">Dikirim</option>
        </select>
        <FieldError errors={state.errors} name="status" />
      </div>

      <Button type="submit" disabled={pending}>{pending ? 'Menyimpan…' : 'Simpan Laporan'}</Button>
    </form>
  )
}
