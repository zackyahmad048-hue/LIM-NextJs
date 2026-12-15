import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listLaporan5 } from '@/modules/safari/presentation/queries/list-laporan5.query'
import { createLaporan5Action } from '@/modules/safari/presentation/actions/create-laporan5.action'

export const instant = false

export default async function SafariLaporan5Page() {
  const rows = await withModuleGuard('safari', 'read', () => listLaporan5())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Laporan 1-5" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Laporan</h2>
        <ActionForm action={createLaporan5Action} submitLabel="Simpan Laporan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nomor (1-5)" name="nomor">
              <select name="nomor" required defaultValue="" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="" disabled>Pilih nomor</option>
                {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </FormField>
            <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <div className="sm:col-span-2">
              <FormField label="Judul" name="judul"><input name="judul" required minLength={5} maxLength={200} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            </div>
            <div className="sm:col-span-2">
              <FormField label="Isi" name="isi"><textarea name="isi" required minLength={10} rows={5} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            </div>
            <FormField label="Status" name="status">
              <select name="status" defaultValue="DRAFT" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="DRAFT">Draft</option>
                <option value="DIKIRIM">Dikirim</option>
                <option value="DITERIMA">Diterima</option>
                <option value="DITOLAK">Ditolak</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Laporan ({rows.length})</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada laporan" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">No</th><th className="p-3">Judul</th><th className="p-3">Tanggal</th><th className="p-3">Status</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-3">{r.nomor}</td>
                    <td className="p-3">{r.judul}</td>
                    <td className="p-3">{new Date(r.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3">{r.status}</td>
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
