import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { gantiSandiAction } from '@/modules/authentication/presentation/actions/ganti-sandi.action'

export const instant = false

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export default function GantiSandiPage() {
  return (
    <section className="max-w-md space-y-3">
      <h1 className="text-lg font-medium">Ganti Kata Sandi</h1>
      <p className="text-sm text-muted-foreground">
        Kata sandi akun ini harus diganti sebelum Anda bisa membuka halaman dashboard lain.
      </p>
      <ActionForm action={gantiSandiAction} submitLabel="Ganti Kata Sandi">
        <div className="space-y-4">
          <FormField label="Kata sandi lama" name="sandiLama">
            <input name="sandiLama" type="password" required autoComplete="current-password" className={inputClass} />
          </FormField>
          <FormField label="Kata sandi baru (minimal 8 karakter)" name="sandiBaru">
            <input name="sandiBaru" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
          </FormField>
          <FormField label="Konfirmasi kata sandi baru" name="konfirmasi">
            <input name="konfirmasi" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
          </FormField>
        </div>
      </ActionForm>
    </section>
  )
}
