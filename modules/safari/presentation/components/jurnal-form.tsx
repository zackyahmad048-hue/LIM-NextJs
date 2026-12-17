'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import { fixJurnalAction } from '@/modules/safari/presentation/actions/fix-jurnal.action'
import { JURNAL_SECTIONS, type JurnalFieldDef } from '@/modules/safari/domain/jurnal-safari.fields'
import type { ActionResult } from '@/types/api'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'
const checkClass = 'w-4 h-4'

export interface DelegasiSelectOption {
  id: string
  label: string
}

interface JurnalFormProps {
  mode: 'create' | 'edit'
  initial?: JurnalHarianSafariRecord
  isDelegasi?: boolean
  manager?: boolean
  delegasiOptions?: DelegasiSelectOption[]
}

function getInitialValue(initial: JurnalHarianSafariRecord | undefined, name: string): string | number | boolean | undefined {
  if (!initial) return undefined
  const v = initial[name as keyof JurnalHarianSafariRecord]
  if (typeof v === 'boolean') return v
  if (typeof v === 'number') return v
  if (typeof v === 'string') return v
  return undefined
}

function getStringVal(initial: JurnalHarianSafariRecord | undefined, name: string): string {
  const v = getInitialValue(initial, name)
  if (typeof v === 'string') return v
  if (typeof v === 'number') return String(v)
  return ''
}

export function JurnalForm({ mode, initial, isDelegasi = false, manager = false, delegasiOptions }: JurnalFormProps) {
  const isEdit = mode === 'edit'
  const action = isEdit ? fixJurnalAction : createJurnalAction

  const getVal = (name: string) => getStringVal(initial, name)

  const getChecked = (name: string) => {
    const v = getInitialValue(initial, name)
    return Boolean(v)
  }

  const [checkedState, setCheckedState] = useState<Record<string, boolean>>(() => {
    const initialChecked: Record<string, boolean> = {}
    JURNAL_SECTIONS.forEach((section) => {
      section.fields.forEach((f) => {
        if (f.type === 'checkbox') {
          initialChecked[f.name] = getChecked(f.name)
        }
      })
    })
    return initialChecked
  })

  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => {
      const result = await action(formData)
      // React 19 mengosongkan field uncontrolled setelah action selesai (termasuk saat
      // validasi gagal). Checkbox dibuat controlled agar tampilan selalu sama dengan
      // state yang menentukan field mana yang tampil.
      if (result.success && !isEdit) setCheckedState({})
      return result
    },
    { success: false } as ActionResult<unknown>,
  )

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setCheckedState((prev) => ({ ...prev, [name]: checked }))
  }

  const shouldShow = (field: JurnalFieldDef) => {
    if (!field.dependsOn) return true
    return checkedState[field.dependsOn] === true
  }

  return (
    <form action={formAction}>
      {state.error && (
        <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-2 text-sm text-destructive">{state.error}</p>
      )}
      {state.success && (
        <p role="status" className="mb-4 rounded-md bg-success/10 p-2 text-sm text-success">Berhasil disimpan.</p>
      )}
      {isEdit && initial && <input type="hidden" name="id" value={initial.id} />}
      {!isDelegasi && manager && !isEdit && (
        <FormField label="Delegasi" name="delegasiId">
          <select name="delegasiId" required className={inputClass}>
            <option value="" disabled>Pilih delegasi</option>
            {delegasiOptions?.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="delegasiId" />
        </FormField>
      )}
      {!isEdit && (
        <FormField label="Tanggal" name="tanggal">
          <input name="tanggal" type="date" required defaultValue={getVal('tanggal')} className={inputClass} />
          <FieldError errors={state.errors} name="tanggal" />
        </FormField>
      )}

      <div className="space-y-6">
        {JURNAL_SECTIONS.map((section) => (
          <fieldset key={section.title} className="rounded-lg border p-4 space-y-4">
            <legend className="font-medium text-sm">{section.title}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {section.fields.map((field) => {
                const show = shouldShow(field)
                if (!show) return null

                return (
                  <FormField
                    key={field.name}
                    label={field.required ? `${field.label} (wajib)` : field.label}
                    name={field.name}
                  >
                    {field.type === 'checkbox' ? (
                      <input
                        id={field.name}
                        name={field.name}
                        type="checkbox"
                        checked={checkedState[field.name] === true}
                        onChange={(e) => handleCheckboxChange(field.name, e.target.checked)}
                        className={checkClass}
                      />
                    ) : field.type === 'textarea' ? (
                      <textarea
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        defaultValue={getVal(field.name)}
                        rows={field.rows ?? 2}
                        className={inputClass}
                      />
                    ) : field.type === 'number' ? (
                      <input
                        id={field.name}
                        name={field.name}
                        type="number"
                        required={field.required}
                        min={field.min ?? 0}
                        defaultValue={getVal(field.name)}
                        className={inputClass}
                      />
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        defaultValue={getVal(field.name)}
                        className={inputClass}
                      />
                    )}
                    <FieldError errors={state.errors} name={field.name} />
                  </FormField>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <button type="submit" disabled={pending} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50">
        {pending ? 'Menyimpan…' : isEdit ? 'Simpan Perbaikan' : 'Kirim Jurnal'}
      </button>
    </form>
  )
}