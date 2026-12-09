import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listAllBasecampPublic } from '@/modules/safari/application/safari-operations'
import { createBasecampAction } from '@/modules/safari/presentation/actions/create-basecamp.action'

export const instant = false

export default async function SafariBasecampPage() {
  const rows = await withModuleGuard('safari', 'read', () => listAllBasecampPublic())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan — Basecamp" description="Tempat tinggal delegasi (kapasitas maksimal 4 orang)" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Tambah Basecamp</h2>
        <ActionForm action={createBasecampAction} submitLabel="Simpan Basecamp">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nama" name="nama"><input name="nama" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Alamat" name="alamat"><input name="alamat" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Provinsi" name="provinsi"><input name="provinsi" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Kabupaten" name="kabupaten"><input name="kabupaten" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Kecamatan" name="kecamatan"><input name="kecamatan" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Dusun (ops.)" name="dusun"><input name="dusun" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Kapasitas (ops.)" name="kapasitas"><input name="kapasitas" type="number" min={1} max={4} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Penanggung Jawab (ops.)" name="penanggungJawab"><input name="penanggungJawab" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="No HP (ops.)" name="noHp"><input name="noHp" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Status" name="status">
              <select name="status" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="AKTIF">Aktif</option>
                <option value="TIDAK_AKTIF">Tidak Aktif</option>
                <option value="DISELESAI">Diselesaikan</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Basecamp</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada basecamp" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">Wilayah</th><th className="p-3">Kapasitas</th><th className="p-3">Penanggung Jawab</th><th className="p-3">Status</th></tr></thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="p-3">{b.nama}</td>
                    <td className="p-3">{b.kabupaten}, {b.provinsi}</td>
                    <td className="p-3">{b.kapasitas} orang</td>
                    <td className="p-3">{b.penanggungJawab ?? '—'}</td>
                    <td className="p-3">{b.status}</td>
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