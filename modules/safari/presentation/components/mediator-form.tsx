'use client'

import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createMediatorAction } from '../actions/create-mediator.action'
import type { ActionResult } from '@/types/api'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export function MediatorForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => createMediatorAction(formData),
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
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama" name="nama">
          <input name="nama" required className={inputClass} />
          <FieldError errors={state.errors} name="nama" />
        </FormField>
        <FormField label="No HP" name="noHp">
          <input name="noHp" required className={inputClass} />
          <FieldError errors={state.errors} name="noHp" />
        </FormField>
        <FormField label="Email (ops.)" name="email">
          <input name="email" type="email" className={inputClass} />
          <FieldError errors={state.errors} name="email" />
        </FormField>
        <FormField label="Alamat (ops.)" name="alamat">
          <input name="alamat" className={inputClass} />
          <FieldError errors={state.errors} name="alamat" />
        </FormField>
        <FormField label="Kecamatan" name="kecamatan">
          <input name="kecamatan" required className={inputClass} />
          <FieldError errors={state.errors} name="kecamatan" />
        </FormField>
        <FormField label="Kabupaten" name="kabupaten">
          <input name="kabupaten" required className={inputClass} />
          <FieldError errors={state.errors} name="kabupaten" />
        </FormField>
        <FormField label="Provinsi" name="provinsi">
          <input name="provinsi" required className={inputClass} />
          <FieldError errors={state.errors} name="provinsi" />
        </FormField>
        <FormField label="Peran" name="peran">
          <select name="peran" defaultValue="PENGHUBUNG" className={inputClass}>
            <option value="PENGHUBUNG">Penghubung</option>
            <option value="PENGANTAR">Pengantar</option>
            <option value="PENGELOL">Pengelol</option>
          </select>
          <FieldError errors={state.errors} name="peran" />
        </FormField>
        <FormField label="Status" name="status">
          <select name="status" defaultValue="AKTIF" className={inputClass}>
            <option value="AKTIF">Aktif</option>
            <option value="TIDAK_AKTIF">Tidak Aktif</option>
          </select>
          <FieldError errors={state.errors} name="status" />
        </FormField>
      </div>
      <button type="submit" disabled={pending} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50">
        {pending ? 'Menyimpan…' : 'Simpan Mediator'}
      </button>
    </form>
  )
}
