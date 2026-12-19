'use client'

import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { FieldError } from '@/components/forms/action-form'
import { createLaporanSidakAction } from '../actions/create-laporan-sidak.action'
import type { ActionResult } from '@/types/api'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export function SidakForm({
  delegasiOptions,
}: {
  delegasiOptions: { id: string; label: string }[]
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => createLaporanSidakAction(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <form action={formAction}>
      {state.error && (
        <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-2 text-sm text-destructive">{state.error}</p>
      )}
      {state.success && (
        <p role="status" className="mb-4 rounded-md bg-success/10 p-2 text-sm text-success">Berhasil disimpan.</p>
      )}
      <p className="mb-4 text-xs text-muted-foreground">{LEGEND_WAJIB}</p>
      <div className="space-y-6">
      <FormSection title="Sidak" help="Delegasi mana dan tanggal kapan diperiksa.">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Delegasi" name="delegasiId" required>
          <select name="delegasiId" required defaultValue="" className={inputClass}>
            <option value="" disabled>Pilih delegasi</option>
            {delegasiOptions.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="delegasiId" />
        </FormField>
        <FormField label="Tanggal sidak" name="tanggalSidak" required>
          <input name="tanggalSidak" type="date" required className={inputClass} />
          <FieldError errors={state.errors} name="tanggalSidak" />
        </FormField>
      </div>
      </FormSection>
      <Separator />
      <FormSection title="Hasil sidak" help="Apa yang terlihat di lapangan. Kendala dan rekomendasi boleh dikosongkan.">
      <div className="space-y-4">
        <FormField label="Kondisi kegiatan" name="kondisiKegiatan" required>
          <textarea name="kondisiKegiatan" required rows={2} className={inputClass} />
          <FieldError errors={state.errors} name="kondisiKegiatan" />
        </FormField>
        <FormField label="Kondisi delegasi" name="kondisiDelegasi" required>
          <textarea name="kondisiDelegasi" required rows={2} className={inputClass} />
          <FieldError errors={state.errors} name="kondisiDelegasi" />
        </FormField>
        <FormField label="Kendala (ops.)" name="kendala">
          <textarea name="kendala" rows={2} className={inputClass} />
          <FieldError errors={state.errors} name="kendala" />
        </FormField>
        <FormField label="Rekomendasi (ops.)" name="rekomendasi">
          <textarea name="rekomendasi" rows={2} className={inputClass} />
          <FieldError errors={state.errors} name="rekomendasi" />
        </FormField>
      </div>
      </FormSection>
      </div>
      <button type="submit" disabled={pending} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50">
        {pending ? 'Menyimpan…' : 'Simpan Sidak'}
      </button>
    </form>
  )
}
