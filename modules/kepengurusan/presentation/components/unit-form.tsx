'use client'

import { useActionState, useState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createUnitAction } from '@/modules/kepengurusan/presentation/actions/create-unit.action'
import { updateUnitAction } from '@/modules/kepengurusan/presentation/actions/update-unit.action'
import type { ActionResult } from '@/types/api'
import type { TingkatUnit } from '@/modules/kepengurusan/domain/unit-hierarchy.rules'
import { parentOptionsFor, type UnitOptionSource } from './unit-form-options'

export interface UnitFormInitial {
  id: string
  namaUnit: string
  levelCode: string
  tingkat: TingkatUnit
  wilayah?: string | null
  deskripsi?: string | null
  parentId?: string | null
}

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export function UnitForm({ units, initial }: { units: UnitOptionSource[]; initial?: UnitFormInitial }) {
  const isEdit = initial !== undefined
  const action = isEdit ? updateUnitAction : createUnitAction
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
    { success: false } as ActionResult<unknown>,
  )
  const [tingkat, setTingkat] = useState<TingkatUnit>(initial?.tingkat ?? 'PW')
  const [levelCode, setLevelCode] = useState(initial?.levelCode ?? '')
  const [parentId, setParentId] = useState(initial?.parentId ?? '')

  const { options, allowNoParent, parentRequired } = parentOptionsFor(units, tingkat, levelCode)
  const parentValue = options.some((o) => o.id === parentId) ? parentId : ''

  function handleTingkatChange(value: TingkatUnit) {
    setTingkat(value)
    const next = parentOptionsFor(units, value, levelCode)
    if (!next.options.some((o) => o.id === parentId)) setParentId('')
  }

  return (
    <form action={formAction}>
      {state.error && (
        <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-2 text-sm text-destructive">{state.error}</p>
      )}
      {state.success && (
        <p role="status" className="mb-4 rounded-md bg-success/10 p-2 text-sm text-success">Berhasil disimpan.</p>
      )}
      {isEdit && <input type="hidden" name="id" value={initial.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama Unit" name="namaUnit">
          <input name="namaUnit" required maxLength={150} defaultValue={initial?.namaUnit ?? ''} className={inputClass} />
          <FieldError errors={state.errors} name="namaUnit" />
        </FormField>
        <FormField label="Kode Level" name="levelCode">
          <input
            name="levelCode"
            required
            maxLength={50}
            value={levelCode}
            onChange={(e) => setLevelCode(e.target.value)}
            className={inputClass}
          />
          <FieldError errors={state.errors} name="levelCode" />
        </FormField>
        <FormField label="Tingkat" name="tingkat">
          <select
            name="tingkat"
            required
            value={tingkat}
            onChange={(e) => handleTingkatChange(e.target.value as TingkatUnit)}
            className={inputClass}
          >
            <option value="PP">PP — Pusat</option>
            <option value="PW">PW — Wilayah</option>
            <option value="PC">PC — Cabang</option>
          </select>
          <FieldError errors={state.errors} name="tingkat" />
        </FormField>
        <FormField label="Induk Unit" name="parentId">
          <select
            name="parentId"
            required={parentRequired}
            disabled={options.length === 0}
            value={parentValue}
            onChange={(e) => setParentId(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled={!allowNoParent}>
              {tingkat === 'PP' ? 'Tanpa induk (PP)' : allowNoParent ? 'Tanpa induk (PC.IX)' : 'Pilih induk'}
            </option>
            {options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.namaUnit} ({o.levelCode})
              </option>
            ))}
          </select>
          <FieldError errors={state.errors} name="parentId" />
        </FormField>
        <FormField label="Wilayah" name="wilayah">
          <input name="wilayah" maxLength={100} defaultValue={initial?.wilayah ?? ''} className={inputClass} />
          <FieldError errors={state.errors} name="wilayah" />
        </FormField>
        <FormField label="Deskripsi" name="deskripsi">
          <textarea name="deskripsi" rows={2} defaultValue={initial?.deskripsi ?? ''} className={inputClass} />
          <FieldError errors={state.errors} name="deskripsi" />
        </FormField>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50"
      >
        {pending ? 'Menyimpan…' : isEdit ? 'Simpan Perubahan' : 'Buat Unit'}
      </button>
    </form>
  )
}
