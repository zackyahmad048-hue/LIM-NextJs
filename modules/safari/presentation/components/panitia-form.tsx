'use client'

import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { FieldError } from '@/components/forms/action-form'
import { createPanitiaSafariDaerahAction } from '@/modules/safari/presentation/actions/create-panitia-safari-daerah.action'
import { updatePanitiaSafariDaerahAction } from '@/modules/safari/presentation/actions/update-panitia-safari-daerah.action'
import type { ActionResult } from '@/types/api'
import type { PanitiaUnitOption } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'

export interface PanitiaFormInitial {
  id: string
  nama: string
  kodeIndeks: string
  unitId: string
  unitLabel: string
}

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export function PanitiaForm({
  unitOptions,
  initial,
  kodeReadOnly,
}: {
  unitOptions: PanitiaUnitOption[]
  initial?: PanitiaFormInitial
  kodeReadOnly: boolean
}) {
  const isEdit = initial !== undefined
  const action = isEdit ? updatePanitiaSafariDaerahAction : createPanitiaSafariDaerahAction
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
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
      {isEdit && <input type="hidden" name="id" value={initial.id} />}
      <FormSection title="Data panitia" help="Nama, kode indeks, dan unit pembina.">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama Panitia" name="nama" required>
          <input name="nama" required maxLength={150} defaultValue={initial?.nama ?? ''} className={inputClass} />
          <FieldError errors={state.errors} name="nama" />
        </FormField>
        <FormField label="Kode Indeks" name="kodeIndeks" required>
          <input
            name="kodeIndeks"
            required
            maxLength={50}
            defaultValue={initial?.kodeIndeks ?? ''}
            readOnly={kodeReadOnly}
            aria-readonly={kodeReadOnly || undefined}
            className={kodeReadOnly ? `${inputClass} bg-muted/50 text-muted-foreground` : inputClass}
          />
          <FieldError errors={state.errors} name="kodeIndeks" />
          {kodeReadOnly && (
            <p className="text-xs text-muted-foreground">Kode indeks hanya boleh diubah oleh pengelola.</p>
          )}
        </FormField>
        {isEdit ? (
          <FormField label="Unit" name="unitId">
            <input value={initial.unitLabel} readOnly aria-readonly className={`${inputClass} bg-muted/50 text-muted-foreground`} />
          </FormField>
        ) : (
          <FormField label="Unit" name="unitId" required>
            <select name="unitId" required defaultValue="" className={inputClass}>
              <option value="" disabled>Pilih unit</option>
              {unitOptions.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.namaUnit} ({u.levelCode})
                </option>
              ))}
            </select>
            <FieldError errors={state.errors} name="unitId" />
          </FormField>
        )}
      </div>
      </FormSection>
      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50"
      >
        {pending ? 'Menyimpan…' : isEdit ? 'Simpan Perubahan' : 'Buat Panitia'}
      </button>
    </form>
  )
}
