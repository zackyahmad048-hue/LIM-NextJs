'use client'

import { useActionState, useState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { FieldError } from '@/components/forms/action-form'
import { createDelegasiDenganAkunAction } from '../actions/create-delegasi.action'
import { UNIT_PONDOK_OPTIONS } from '@/modules/safari/domain/delegasi-safari.schema'
import { AlamatBerjenjang } from './alamat-berjenjang'
import type { ActionResult } from '@/types/api'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export interface OpsiDelegasi {
  id: string
  label: string
}

type HasilAkunDelegasi = { delegasiId: string; email: string; temporaryPassword: string }

/**
 * ADR-019 satu langkah: akun User + profil DelegasiSafari dibuat bersamaan.
 * Safari Daerah untuk panitia hanya tampil (diambil dari indeks panitia aktor);
 * pengelola memilih panitia karena bisa mendaftarkan ke panitia mana pun.
 * Semua kolom profil wajib; alamat diisi lewat cascade wilayah (dengan fallback
 * input teks). Kata sandi sementara hanya ada di hasil action ini.
 */
export function DelegasiAkunForm({
  panitiaOptions,
  panitiaLabel,
}: {
  /** null = akun panitia (Safari Daerah tampil saja); array = pengelola memilih. */
  panitiaOptions: OpsiDelegasi[] | null
  /** Label Safari Daerah milik aktor panitia (indeks panitia), untuk mode tampil saja. */
  panitiaLabel?: string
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
      <p className="mb-4 text-xs text-muted-foreground">{LEGEND_WAJIB}</p>
      <div className="space-y-6">
      <FormSection title="Akun login" help="Panitia pembina dan email yang dipakai masuk ke dashboard.">
      <div className="grid gap-4 sm:grid-cols-2">
        {panitiaOptions ? (
          <FormField label="Panitia Safari Daerah" name="panitiaSafariDaerahId" required>
            <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
              <option value="" disabled>Pilih panitia</option>
              {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
            <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
          </FormField>
        ) : (
          <FormField label="Panitia Safari Daerah" name="panitiaLabel">
            <p className="w-full rounded-md border bg-muted/50 px-3 py-2">
              {panitiaLabel ?? 'Otomatis sesuai akun panitia Anda'}
            </p>
          </FormField>
        )}
        <FormField label="Email untuk login" name="email" required>
          <input name="email" type="email" required className={inputClass} />
          <FieldError errors={state.errors} name="email" />
        </FormField>
      </div>
      </FormSection>
      <Separator />
      <FormSection title="Data delegasi" help="Identitas dan tempat dakwah delegasi selama safari.">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama lengkap" name="namaLengkap" required>
          <input name="namaLengkap" required className={inputClass} />
          <FieldError errors={state.errors} name="namaLengkap" />
        </FormField>
        <FormField label="No HP" name="noHp" required>
          <input name="noHp" required className={inputClass} />
          <FieldError errors={state.errors} name="noHp" />
        </FormField>
        <FormField label="Asal daerah (Kota/Kabupaten)" name="asalDaerah" required>
          <input name="asalDaerah" required className={inputClass} />
          <FieldError errors={state.errors} name="asalDaerah" />
        </FormField>
        <FormField label="Jenis pondok" name="jenisPondok">
          <span className="flex items-center gap-4 py-2">
            <label className="inline-flex items-center gap-2">
              <input name="jenisPondok" type="radio" value="INDUK" required className="h-4 w-4" />
              Induk
            </label>
            <label className="inline-flex items-center gap-2">
              <input name="jenisPondok" type="radio" value="UNIT" className="h-4 w-4" />
              Unit
            </label>
          </span>
          <FieldError errors={state.errors} name="jenisPondok" />
        </FormField>
        <FormField label="Himpunan pelajar (wajib diisi jika pondok induk)" name="himpunanPelajar">
          <input name="himpunanPelajar" className={inputClass} />
          <FieldError errors={state.errors} name="himpunanPelajar" />
        </FormField>
        <FormField label="Unit pondok (wajib diisi jika pondok unit)" name="unitPondok">
          <select name="unitPondok" defaultValue="" className={inputClass}>
            <option value="">Pilih unit pondok</option>
            {UNIT_PONDOK_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
          <FieldError errors={state.errors} name="unitPondok" />
        </FormField>
        <FormField label="Kamar" name="kamar" required>
          <input name="kamar" required className={inputClass} placeholder="Contoh: A12" />
          <FieldError errors={state.errors} name="kamar" />
        </FormField>
        <FormField label="Titik mukim" name="titikMukim" required>
          <input name="titikMukim" required className={inputClass} />
          <FieldError errors={state.errors} name="titikMukim" />
        </FormField>
        <FormField label="Titik dakwah" name="titikDakwah" required>
          <input name="titikDakwah" required className={inputClass} />
          <FieldError errors={state.errors} name="titikDakwah" />
        </FormField>
        <FormField label="Nama mediator" name="namaMediator" required>
          <input name="namaMediator" required className={inputClass} />
          <FieldError errors={state.errors} name="namaMediator" />
        </FormField>
        <FormField label="Dusun" name="dusun" required>
          <input name="dusun" required className={inputClass} />
          <FieldError errors={state.errors} name="dusun" />
        </FormField>
        <FormField label="RT/RW" name="rtRw" required>
          <input name="rtRw" required className={inputClass} placeholder="Contoh: RT 02 / RW 05" />
          <FieldError errors={state.errors} name="rtRw" />
        </FormField>
        <AlamatBerjenjang errors={state.errors} />
      </div>
      </FormSection>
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
