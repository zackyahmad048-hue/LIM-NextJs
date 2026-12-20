'use client'

import { useActionState, useState } from 'react'
import { AlertCircle, Copy } from 'lucide-react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { FieldError } from '@/components/forms/action-form'
import { NativeSelect } from '@/components/forms/native-select'
import { StickyActionBar } from '@/components/forms/sticky-action-bar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { createDelegasiDenganAkunAction } from '../actions/create-delegasi.action'
import { KelasBagianFields, PondokFields } from './delegasi-profil-fields'
import { AlamatBerjenjang } from './alamat-berjenjang'
import type { ActionResult } from '@/types/api'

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
        <p role="alert" className="mb-4 flex items-start gap-1.5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </p>
      )}
      {hasil && <HasilSandiSekali email={hasil.email} password={hasil.temporaryPassword} judul="Akun delegasi untuk" />}
      <p className="mb-4 text-sm text-muted-foreground">{LEGEND_WAJIB}</p>
      <div className="space-y-6">
        <FormSection title="Akun login" help="Panitia pembina dan email yang dipakai masuk ke dashboard.">
          <div className="grid gap-4 md:grid-cols-2">
            {panitiaOptions ? (
              <FormField label="Panitia Safari Daerah" name="panitiaSafariDaerahId" required>
                <NativeSelect id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" required defaultValue="">
                  <option value="" disabled>Pilih panitia</option>
                  {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </NativeSelect>
                <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
              </FormField>
            ) : (
              <FormField label="Panitia Safari Daerah" name="panitiaLabel">
                <Input
                  id="panitiaLabel"
                  readOnly
                  aria-readonly="true"
                  value={panitiaLabel ?? 'Otomatis sesuai akun panitia Anda'}
                  className="bg-muted/50 text-muted-foreground"
                />
              </FormField>
            )}
            <FormField label="Email untuk login" name="email" required>
              <Input id="email" name="email" type="email" inputMode="email" autoComplete="off" required />
              <FieldError errors={state.errors} name="email" />
            </FormField>
          </div>
        </FormSection>
        <Separator />
        <FormSection title="Data delegasi" help="Identitas dan tempat dakwah delegasi selama safari.">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Nama lengkap" name="namaLengkap" required>
              <Input id="namaLengkap" name="namaLengkap" required autoComplete="name" />
              <FieldError errors={state.errors} name="namaLengkap" />
            </FormField>
            <FormField label="Asal daerah (Kota/Kabupaten)" name="asalDaerah" required>
              <Input id="asalDaerah" name="asalDaerah" required autoComplete="off" />
              <FieldError errors={state.errors} name="asalDaerah" />
            </FormField>
            <PondokFields errors={state.errors} />
            <FormField label="Kamar" name="kamar" required>
              <Input id="kamar" name="kamar" required placeholder="Contoh: A12" autoComplete="off" />
              <FieldError errors={state.errors} name="kamar" />
            </FormField>
            <KelasBagianFields errors={state.errors} />
            <FormField label="Titik mukim" name="titikMukim" required>
              <Input id="titikMukim" name="titikMukim" required autoComplete="off" />
              <FieldError errors={state.errors} name="titikMukim" />
            </FormField>
            <FormField label="Titik dakwah" name="titikDakwah" required>
              <Input id="titikDakwah" name="titikDakwah" required autoComplete="off" />
              <FieldError errors={state.errors} name="titikDakwah" />
            </FormField>
            <FormField label="Dusun" name="dusun" required>
              <Input id="dusun" name="dusun" required autoComplete="off" />
              <FieldError errors={state.errors} name="dusun" />
            </FormField>
            <FormField label="RT/RW" name="rtRw" required>
              <Input id="rtRw" name="rtRw" required placeholder="Contoh: RT 02 / RW 05" autoComplete="off" />
              <FieldError errors={state.errors} name="rtRw" />
            </FormField>
            <AlamatBerjenjang errors={state.errors} />
            <FormField label="Nama mediator" name="namaMediator" required>
              <Input id="namaMediator" name="namaMediator" required autoComplete="off" />
              <FieldError errors={state.errors} name="namaMediator" />
            </FormField>
            <FormField label="No HP" name="noHp" required>
              <Input id="noHp" name="noHp" type="tel" inputMode="tel" autoComplete="tel" required placeholder="08xxxxxxxxxx" />
              <FieldError errors={state.errors} name="noHp" />
            </FormField>
          </div>
        </FormSection>
      </div>
      <StickyActionBar>
        <Button type="submit" disabled={pending} className="w-full md:w-auto">
          {pending ? 'Menyimpan…' : 'Buat Akun Delegasi'}
        </Button>
      </StickyActionBar>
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
    <div role="status" className="mb-4 space-y-2 rounded-xl bg-success/10 p-3 text-sm text-success">
      <p>{judul} {email}. Kata sandi sementara:</p>
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded-xl bg-background px-2 py-1 font-mono text-base text-foreground">{password}</code>
        <Button type="button" variant="outline" size="sm" onClick={salin}>
          <Copy aria-hidden="true" />
          {status === 'tersalin' ? 'Tersalin' : 'Salin sekarang'}
        </Button>
        {status === 'gagal' && (
          <span className="flex items-start gap-1.5 text-sm text-destructive">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>Gagal menyalin; salin manual dari teks di atas.</span>
          </span>
        )}
      </div>
      <p className="text-sm text-success">
        Kata sandi ini tampil sekali dan tidak muncul lagi setelah halaman ditutup. Catat, salin sekarang, lalu bagikan
        ke delegasi untuk login berikutnya.
      </p>
    </div>
  )
}
