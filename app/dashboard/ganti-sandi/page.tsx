import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Ganti Sandi' }
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { LEGEND_WAJIB } from '@/components/forms/form-section'
import { Input } from '@/components/ui/input'
import { gantiSandiAction } from '@/modules/authentication/presentation/actions/ganti-sandi.action'

export const instant = false

export default function GantiSandiPage() {
  return (
    <section className="max-w-md space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Ganti Kata Sandi</h1>
      <p className="text-sm text-muted-foreground">
        Kata sandi akun ini harus diganti sebelum Anda bisa membuka halaman dashboard lain.
      </p>
      <ActionForm action={gantiSandiAction} submitLabel="Ganti Kata Sandi">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">{LEGEND_WAJIB}</p>
          <FormField label="Kata sandi lama" name="sandiLama" required>
            <Input id="sandiLama" name="sandiLama" type="password" required autoComplete="current-password" />
          </FormField>
          <FormField label="Kata sandi baru (minimal 8 karakter)" name="sandiBaru" required>
            <Input id="sandiBaru" name="sandiBaru" type="password" required minLength={8} autoComplete="new-password" />
          </FormField>
          <FormField label="Konfirmasi kata sandi baru" name="konfirmasi" required>
            <Input id="konfirmasi" name="konfirmasi" type="password" required minLength={8} autoComplete="new-password" />
          </FormField>
        </div>
      </ActionForm>
    </section>
  )
}
