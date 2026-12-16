'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import { fixJurnalAction } from '@/modules/safari/presentation/actions/fix-jurnal.action'
import type { ActionResult } from '@/types/api'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'
const checkClass = 'w-4 h-4'
const textAreaClass = 'w-full rounded-md border bg-transparent px-3 py-2'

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

const JURNAL_SECTIONS = [
  {
    title: 'Kultum',
    fields: [
      { name: 'kultumDilaksanakan', label: 'Kultum dilaksanakan', type: 'checkbox' as const },
      { name: 'kultumIsi', label: 'Isi kultum', type: 'textarea' as const, rows: 2, dependsOn: 'kultumDilaksanakan' },
      { name: 'kultumJumlahJamaah', label: 'Jumlah jamaah', type: 'number' as const, min: 0, dependsOn: 'kultumDilaksanakan' },
      { name: 'kultumCatatan', label: 'Catatan', type: 'text' as const, dependsOn: 'kultumDilaksanakan' },
    ],
  },
  {
    title: 'Muasyaroh',
    fields: [
      { name: 'muasyarohDilaksanakan', label: 'Muasyaroh dilaksanakan', type: 'checkbox' as const },
      { name: 'muasyarohCatatan', label: 'Catatan', type: 'textarea' as const, rows: 2, dependsOn: 'muasyarohDilaksanakan' },
    ],
  },
  {
    title: 'Imam Sholat',
    fields: [
      { name: 'imamSubuh', label: 'Imam Subuh', type: 'checkbox' as const },
      { name: 'imamDzuhur', label: 'Imam Dzuhur', type: 'checkbox' as const },
      { name: 'imamAshar', label: 'Imam Ashar', type: 'checkbox' as const },
      { name: 'imamMaghrib', label: 'Imam Maghrib', type: 'checkbox' as const },
      { name: 'imamIsya', label: 'Imam Isya', type: 'checkbox' as const },
      { name: 'imamTarawihDilaksanakan', label: 'Imam Tarawih', type: 'checkbox' as const },
    ],
  },
  {
    title: 'Mengajar TPQ',
    fields: [
      { name: 'mengajarTpqDilaksanakan', label: 'Mengajar TPQ', type: 'checkbox' as const },
      { name: 'jumlahSantriTpq', label: 'Jumlah santri', type: 'number' as const, min: 0, dependsOn: 'mengajarTpqDilaksanakan' },
      { name: 'pelajaranTpq', label: 'Pelajaran', type: 'textarea' as const, rows: 2, dependsOn: 'mengajarTpqDilaksanakan' },
    ],
  },
  {
    title: 'Ngaji Kuping',
    fields: [
      { name: 'ngajiKupingDilaksanakan', label: 'Ngaji kuping', type: 'checkbox' as const },
      { name: 'ngajiKupingMateri', label: 'Materi', type: 'textarea' as const, rows: 2, dependsOn: 'ngajiKupingDilaksanakan' },
    ],
  },
  {
    title: 'Kuliah Subuh',
    fields: [
      { name: 'kuliahSubuhDilaksanakan', label: 'Kuliah subuh', type: 'checkbox' as const },
      { name: 'kulsubIsi', label: 'Isi kuliah', type: 'textarea' as const, rows: 2, dependsOn: 'kuliahSubuhDilaksanakan' },
      { name: 'kulsubJumlahJamaah', label: 'Jumlah jamaah', type: 'number' as const, min: 0, dependsOn: 'kuliahSubuhDilaksanakan' },
      { name: 'kulsubCatatan', label: 'Catatan', type: 'text' as const, dependsOn: 'kuliahSubuhDilaksanakan' },
    ],
  },
  {
    title: 'Ziarah Makam',
    fields: [
      { name: 'ziarahMakamDilaksanakan', label: 'Ziarah makam', type: 'checkbox' as const },
      { name: 'ziarahCatatan', label: 'Catatan', type: 'textarea' as const, rows: 2, dependsOn: 'ziarahMakamDilaksanakan' },
    ],
  },
  {
    title: 'Bakti Sosial',
    fields: [
      { name: 'baktiSosialDilaksanakan', label: 'Bakti sosial', type: 'checkbox' as const },
      { name: 'baktiSosialCatatan', label: 'Catatan', type: 'textarea' as const, rows: 2, dependsOn: 'baktiSosialDilaksanakan' },
    ],
  },
  {
    title: 'Lainnya',
    fields: [
      { name: 'kegiatanPositifLain', label: 'Kegiatan positif lain', type: 'textarea' as const, rows: 2 },
      { name: 'adaKendala', label: 'Ada kendala', type: 'checkbox' as const },
      { name: 'kendalaCatatan', label: 'Kendala (bila ada)', type: 'textarea' as const, rows: 2, dependsOn: 'adaKendala' },
      { name: 'catatanUmum', label: 'Catatan umum', type: 'textarea' as const, rows: 2 },
    ],
  },
]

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
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
    { success: false } as ActionResult<unknown>,
  )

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

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setCheckedState((prev) => ({ ...prev, [name]: checked }))
  }

  const shouldShow = (field: (typeof JURNAL_SECTIONS)[number]['fields'][number]) => {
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
                  <FormField key={field.name} label={field.label} name={field.name}>
                    {field.type === 'checkbox' ? (
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          name={field.name}
                          type="checkbox"
                          defaultChecked={getChecked(field.name)}
                          onChange={(e) => handleCheckboxChange(field.name, e.target.checked)}
                          className={checkClass}
                        />
                        {field.label}
                      </label>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        defaultValue={getVal(field.name)}
                        rows={field.rows ?? 2}
                        className={textAreaClass}
                      />
                    ) : field.type === 'number' ? (
                      <input
                        name={field.name}
                        type="number"
                        min={field.min ?? 0}
                        defaultValue={getVal(field.name)}
                        className={inputClass}
                      />
                    ) : (
                      <input name={field.name} defaultValue={getVal(field.name)} className={inputClass} />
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