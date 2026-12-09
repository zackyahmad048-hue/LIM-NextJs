import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listAllMediatorPublic } from '@/modules/safari/application/safari-operations'
import { createMediatorAction } from '@/modules/safari/presentation/actions/create-mediator.action'

export const instant = false

export default async function SafariMediatorPage() {
  const rows = await withModuleGuard('safari', 'read', () => listAllMediatorPublic())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan — Mediator" description="Penghubung delegasi dengan masyarakat" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Tambah Mediator</h2>
        <ActionForm action={createMediatorAction} submitLabel="Simpan Mediator">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nama" name="nama"><input name="nama" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="No HP" name="noHp"><input name="noHp" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Email (ops.)" name="email"><input name="email" type="email" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Alamat (ops.)" name="alamat"><input name="alamat" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Kecamatan" name="kecamatan"><input name="kecamatan" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Kabupaten" name="kabupaten"><input name="kabupaten" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Provinsi" name="provinsi"><input name="provinsi" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Peran" name="peran">
              <select name="peran" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="PENGHUBUNG">Penghubung</option>
                <option value="PENGANTAR">Pengantar</option>
                <option value="PENGELOL">Pengelol</option>
              </select>
            </FormField>
            <FormField label="Status" name="status">
              <select name="status" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="AKTIF">Aktif</option>
                <option value="TIDAK_AKTIF">Tidak Aktif</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Mediator</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada mediator" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">No HP</th><th className="p-3">Wilayah</th><th className="p-3">Peran</th><th className="p-3">Status</th></tr></thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id} className="border-t">
                    <td className="p-3">{m.nama}</td>
                    <td className="p-3">{m.noHp}</td>
                    <td className="p-3">{m.kabupaten}, {m.provinsi}</td>
                    <td className="p-3">{m.peran}</td>
                    <td className="p-3">{m.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}