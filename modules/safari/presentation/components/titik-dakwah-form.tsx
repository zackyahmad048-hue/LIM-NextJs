'use client'

import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createTitikDakwahAction } from '../actions/create-titik-dakwah.action'
import type { ActionResult } from '@/types/api'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export function TitikDakwahForm({
  titikMukimOptions,
}: {
  titikMukimOptions: { id: string; label: string }[]
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => createTitikDakwahAction(formData),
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
        <FormField label="Alamat" name="alamat">
          <input name="alamat" required className={inputClass} />
          <FieldError errors={state.errors} name="alamat" />
        </FormField>
        <FormField label="Provinsi" name="provinsi">
          <input name="provinsi" required className={inputClass} />
          <FieldError errors={state.errors} name="provinsi" />
        </FormField>
        <FormField label="Kabupaten" name="kabupaten">
          <input name="kabupaten" required className={inputClass} />
          <FieldError errors={state.errors} name="kabupaten" />
        </FormField>
        <FormField label="Kecamatan" name="kecamatan">
          <input name="kecamatan" required className={inputClass} />
          <FieldError errors={state.errors} name="kecamatan" />
        </FormField>
        <FormField label="Desa" name="desa">
          <input name="desa" required className={inputClass} />
          <FieldError errors={state.errors} name="desa" />
        </FormField>
        <FormField label="Dusun (ops.)" name="dusun">
          <input name="dusun" className={inputClass} />
          <FieldError errors={state.errors} name="dusun" />
        </FormField>
        <FormField label="Tipe" name="tipeDakwah">
          <select name="tipeDakwah" defaultValue="" className={inputClass}>
            <option value="">Pilih tipe</option>
            <option value="MASJID">Masjid</option>
            <option value="MUSHOLA">Mushola</option>
            <option value="LANGGAR">Langgar</option>
            <option value="LAINNYA">Lainnya</option>
          </select>
          <FieldError errors={state.errors} name="tipeDakwah" />
        </FormField>
        <FormField label="PIC nama (ops.)" name="picNama">
          <input name="picNama" className={inputClass} />
          <FieldError errors={state.errors} name="picNama" />
        </FormField>
        <FormField label="PIC no HP (ops.)" name="picNoHp">
          <input name="picNoHp" className={inputClass} />
          <FieldError errors={state.errors} name="picNoHp" />
        </FormField>
        <FormField label="Titik Mukim (ops.)" name="titikMukimId">
          <select name="titikMukimId" defaultValue="" className={inputClass}>
            <option value="">Tanpa titik mukim</option>
            {titikMukimOptions.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="titikMukimId" />
        </FormField>
      </div>
      <button type="submit" disabled={pending} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50">
        {pending ? 'Menyimpan…' : 'Simpan Titik Dakwah'}
      </button>
    </form>
  )
}
