'use client'

import { useActionState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { FieldError } from '@/components/forms/action-form'
import { FormAlert } from '@/components/forms/form-alert'
import { StickyActionBar } from '@/components/forms/sticky-action-bar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/forms/native-select'
import { saveLaporanSafariAction } from '@/modules/safari/presentation/actions/save-laporan-safari.action'
import type { ActionResult } from '@/types/api'
import type { JenisLaporanSafari, LaporanSafariRow } from '@/modules/safari/domain/laporan-safari.types'
import { LAPORAN_SAFARI_FIELDS } from '@/modules/safari/domain/laporan-safari.types'

export interface LaporanPanitiaOption {
  id: string
  label: string
}

export function LaporanForm({
  jenis,
  panitiaOptions,
  initial,
  terkirim = false,
}: {
  jenis: JenisLaporanSafari
  /** null = panitia aktor (dipaksa server, tanpa select); array = pengelola memilih. */
  panitiaOptions: LaporanPanitiaOption[] | null
  initial?: LaporanSafariRow
  /**>true = perbaikan laporan terkirim oleh pengelola (tercatat audit before/after). */
  terkirim?: boolean
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => saveLaporanSafariAction(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <form action={formAction}>
      {state.error && <div className="mb-4 rounded-xl bg-destructive/10 p-3"><FormAlert message={state.error} /></div>}
      {state.success && (
        <p role="status" className="mb-4 rounded-xl bg-success/10 p-3 text-sm text-success">Berhasil disimpan.</p>
      )}
      <p className="mb-4 text-sm text-muted-foreground">{LEGEND_WAJIB}</p>
      <input type="hidden" name="jenis" value={jenis} />
      {terkirim && (
        <p className="mb-3 rounded-xl bg-warning/10 p-3 text-sm text-warning">
          Perbaikan laporan terkirim oleh pengelola. Perubahan dicatat di audit log (before/after).
        </p>
      )}
      <div className="space-y-6">
      <FormSection title="Identitas laporan" help={`Panitia pelapor dan periode laporan ${jenis}.`}>
      <div className="grid gap-4 md:grid-cols-2">
        {panitiaOptions && (
          <FormField label="Panitia Safari Daerah" name="panitiaSafariDaerahId" required>
            <NativeSelect id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" required defaultValue={initial?.panitiaSafariDaerahId ?? ''}>
              <option value="" disabled>Pilih panitia</option>
              {panitiaOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </NativeSelect>
            <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
          </FormField>
        )}
        <FormField label="Periode (mis. 1448H)" name="periode" required>
          <Input id="periode" name="periode" required defaultValue={initial?.periode ?? ''} autoComplete="off" />
          <FieldError errors={state.errors} name="periode" />
        </FormField>
      </div>
      </FormSection>
      <Separator />
      <FormSection title={`Isian Laporan ${jenis}`} help="Semua isian laporan jenis ini. Boleh disimpan sebagai draft sebelum lengkap.">
      <div className="grid gap-4 md:grid-cols-2">
        {LAPORAN_SAFARI_FIELDS[jenis].map((field) => (
          <FormField key={field.name} label={field.label} name={field.name}>
            {field.kind === 'number' ? (
              <Input id={field.name} name={field.name} type="number" inputMode="numeric" min={0} defaultValue={initial ? String(initial[field.name] ?? '') : ''} />
            ) : (
              <Input id={field.name} name={field.name} defaultValue={initial ? String(initial[field.name] ?? '') : ''} />
            )}
            <FieldError errors={state.errors} name={field.name} />
          </FormField>
        ))}
      </div>
      </FormSection>
      </div>
      <StickyActionBar>
        <Button type="submit" disabled={pending} className="w-full md:w-auto">
          {pending ? 'Menyimpan…' : initial ? (terkirim ? 'Simpan Perubahan' : 'Simpan Perubahan Draft') : 'Simpan Draft'}
        </Button>
      </StickyActionBar>
    </form>
  )
}
