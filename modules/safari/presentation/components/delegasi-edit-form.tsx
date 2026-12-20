'use client'

import { useActionState } from 'react'
import { AlertCircle } from 'lucide-react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { FieldError } from '@/components/forms/action-form'
import { StickyActionBar } from '@/components/forms/sticky-action-bar'
import { NativeSelect } from '@/components/forms/native-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateDelegasiAction } from '../actions/update-delegasi.action'
import { labelKategoriDelegasi } from '@/modules/safari/domain/delegasi-safari.schema'
import { KelasBagianFields, PondokFields } from './delegasi-profil-fields'
import { AlamatBerjenjang } from './alamat-berjenjang'
import type { DelegasiSafariListRow } from '@/modules/safari/domain/delegasi-safari.repository'
import type { ActionResult } from '@/types/api'

export interface OpsiPanitiaEdit {
  id: string
  label: string
}

/**
 * Form ubah delegasi (dipakai panel ?edit=). Error per-field tampil di bawah
 * masing-masing input; state action lokal karena panel adalah server component.
 */
export function DelegasiEditForm({
  editing,
  opsiPanitia,
  manager,
  kembali,
}: {
  editing: DelegasiSafariListRow
  opsiPanitia: OpsiPanitiaEdit[]
  manager: boolean
  /** Filter + halaman yang sedang tampil, dikirim balik ke action setelah simpan. */
  kembali: string
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => updateDelegasiAction(formData),
    { success: false },
  )

  return (
    <form action={formAction}>
      {state.error && (
        <p role="alert" className="mb-4 flex items-start gap-1.5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </p>
      )}
      <input type="hidden" name="id" value={editing.id} />
      {/* Setelah simpan, kembali ke daftar dengan filter + halaman yang sama. */}
      <input type="hidden" name="kembali" value={kembali} />
      <p className="mb-4 text-sm text-muted-foreground">{LEGEND_WAJIB}</p>
      <FormSection title="Data delegasi" help="Identitas, pondok, dan tempat dakwah delegasi.">
        <div className="grid gap-4 md:grid-cols-2">
          {manager && (
            <FormField label="Panitia Safari Daerah" name="panitiaSafariDaerahId">
              <NativeSelect id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" defaultValue={editing.panitiaSafariDaerahId ?? ''}>
                <option value="">Tetap</option>
                {opsiPanitia.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </NativeSelect>
              <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
            </FormField>
          )}
          <FormField label="Nama lengkap" name="namaLengkap" required>
            <Input id="namaLengkap" name="namaLengkap" required defaultValue={editing.namaLengkap} autoComplete="name" />
            <FieldError errors={state.errors} name="namaLengkap" />
          </FormField>
          <FormField label="Asal daerah (kota/kabupaten)" name="asalDaerah" required>
            <Input id="asalDaerah" name="asalDaerah" required defaultValue={editing.asalDaerah ?? ''} autoComplete="off" />
            <FieldError errors={state.errors} name="asalDaerah" />
          </FormField>
          <PondokFields defaultJenis={editing.jenisPondok} defaultHimpunan={editing.himpunanPelajar ?? ''} defaultUnit={editing.unitPondok ?? ''} errors={state.errors} />
          <FormField label="Kamar" name="kamar" required>
            <Input id="kamar" name="kamar" required defaultValue={editing.kamar ?? ''} placeholder="Contoh: A12" autoComplete="off" />
            <FieldError errors={state.errors} name="kamar" />
          </FormField>
          <KelasBagianFields defaultKelas={editing.kelas} defaultBagian={editing.bagian} errors={state.errors} />
          <FormField label="Status" name="statusDelegasi">
            <Input id="statusDelegasi" readOnly aria-readonly="true" value={labelKategoriDelegasi(editing.kategoriDelegasi)} className="bg-muted/50 text-muted-foreground" />
          </FormField>
          <FormField label="Titik mukim" name="titikMukim" required>
            <Input id="titikMukim" name="titikMukim" required defaultValue={editing.titikMukim ?? ''} autoComplete="off" />
            <FieldError errors={state.errors} name="titikMukim" />
          </FormField>
          <FormField label="Titik dakwah" name="titikDakwah" required>
            <Input id="titikDakwah" name="titikDakwah" required defaultValue={editing.titikDakwah ?? ''} autoComplete="off" />
            <FieldError errors={state.errors} name="titikDakwah" />
          </FormField>
          <FormField label="Dusun" name="dusun" required>
            <Input id="dusun" name="dusun" required defaultValue={editing.dusun ?? ''} autoComplete="off" />
            <FieldError errors={state.errors} name="dusun" />
          </FormField>
          <FormField label="RT/RW" name="rtRw" required>
            <Input id="rtRw" name="rtRw" required defaultValue={editing.rtRw ?? ''} placeholder="Contoh: RT 02 / RW 05" autoComplete="off" />
            <FieldError errors={state.errors} name="rtRw" />
          </FormField>
          <AlamatBerjenjang
            defaultKabupatenKota={editing.kabupatenKota ?? ''}
            defaultKecamatan={editing.kecamatan ?? ''}
            defaultDesaKelurahan={editing.desa ?? ''}
            errors={state.errors}
          />
          <FormField label="Nama mediator" name="namaMediator" required>
            <Input id="namaMediator" name="namaMediator" required defaultValue={editing.namaMediator ?? ''} autoComplete="off" />
            <FieldError errors={state.errors} name="namaMediator" />
          </FormField>
          <FormField label="No HP" name="noHp" required>
            <Input id="noHp" name="noHp" type="tel" inputMode="tel" autoComplete="tel" required defaultValue={editing.noHp} />
            <FieldError errors={state.errors} name="noHp" />
          </FormField>
        </div>
      </FormSection>
      <StickyActionBar>
        <Button type="submit" disabled={pending} className="w-full md:w-auto">
          {pending ? 'Menyimpan…' : 'Simpan Perubahan'}
        </Button>
      </StickyActionBar>
    </form>
  )
}