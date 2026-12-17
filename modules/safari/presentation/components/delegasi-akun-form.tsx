'use client'

import { useActionState, useState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { createDelegasiDenganAkunAction } from '../actions/create-delegasi.action'
import type { ActionResult } from '@/types/api'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export interface OpsiDelegasi {
  id: string
  label: string
}

type HasilAkunDelegasi = { delegasiId: string; email: string; temporaryPassword: string }

/**
 * ADR-019 satu langkah: akun User + DelegasiSafari dibuat bersamaan.
 * Kata sandi sementara hanya ada di hasil action ini; tidak pernah dikirim ulang.
 */
export function DelegasiAkunForm({
  titikMukimOptions,
  titikDakwahOptions,
  panitiaOptions,
}: {
  titikMukimOptions: OpsiDelegasi[]
  titikDakwahOptions: OpsiDelegasi[]
  /** null = akun panitia (panitia dipaksa server, tanpa select); array = pengelola memilih. */
  panitiaOptions: OpsiDelegasi[] | null
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => createDelegasiDenganAkunAction(formData),
    { success: false } as ActionResult<HasilAkunDelegasi>,
  )
  const hasil = state.success && state.data ? state.data : null

  return (
    <form action={formAction}>
      {state.error && (
        <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-2 text-sm text-destructive">{state.error}</p>
      )}
      {hasil && <HasilSandiSekali email={hasil.email} password={hasil.temporaryPassword} judul="Akun delegasi untuk" />}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Email akun" name="email">
          <input name="email" type="email" required className={inputClass} />
          <FieldError errors={state.errors} name="email" />
        </FormField>
        <FormField label="Nama lengkap" name="namaLengkap">
          <input name="namaLengkap" required className={inputClass} />
          <FieldError errors={state.errors} name="namaLengkap" />
        </FormField>
        <FormField label="No HP" name="noHp">
          <input name="noHp" required className={inputClass} />
          <FieldError errors={state.errors} name="noHp" />
        </FormField>
        {panitiaOptions && (
          <FormField label="Panitia Safari Daerah" name="panitiaSafariDaerahId">
            <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
              <option value="" disabled>Pilih panitia</option>
              {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
            <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
          </FormField>
        )}
        <FormField label="Titik Mukim" name="titikMukimId">
          <select name="titikMukimId" required defaultValue="" className={inputClass}>
            <option value="" disabled>Pilih titik mukim</option>
            {titikMukimOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
          <FieldError errors={state.errors} name="titikMukimId" />
        </FormField>
        <FormField label="Titik Dakwah" name="titikDakwahId">
          <select name="titikDakwahId" required defaultValue="" className={inputClass}>
            <option value="" disabled>Pilih titik dakwah</option>
            {titikDakwahOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
          <FieldError errors={state.errors} name="titikDakwahId" />
        </FormField>
      </div>
      <button type="submit" disabled={pending} className="mt-4 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50">
        {pending ? 'Menyimpan…' : 'Buat Akun Delegasi'}
      </button>
    </form>
  )
}

/** Blok hasil sandi sekali-tampil; dipakai form akun baru dan tombol reset sandi. */
export function HasilSandiSekali({ email, password, judul }: { email: string; password: string; judul: string }) {
  const [status, setStatus] = useState<'kosong' | 'tersalin' | 'gagal'>('kosong')

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setStatus('tersalin')
    } catch {
      setStatus('gagal')
    }
  }

  return (
    <div role="status" className="mb-4 space-y-2 rounded-md bg-success/10 p-3 text-sm text-success">
      <p>{judul} {email}. Kata sandi sementara:</p>
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded bg-background px-2 py-1 font-mono text-base text-foreground">{password}</code>
        <button
          type="button"
          onClick={salin}
          className="rounded-md border px-2 py-1 text-xs hover:bg-muted"
        >
          {status === 'tersalin' ? 'Tersalin' : 'Salin sekarang'}
        </button>
        {status === 'gagal' && <span className="text-xs text-destructive">Gagal menyalin; salin manual dari teks di atas.</span>}
      </div>
      <p className="text-xs text-success">
        Kata sandi ini tampil sekali dan tidak muncul lagi setelah halaman ditutup. Catat, salin sekarang, lalu bagikan
        ke delegasi untuk login berikutnya.
      </p>
    </div>
  )
}
