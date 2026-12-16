import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listAllJurnal } from '@/modules/safari/presentation/queries/list-jurnal.query'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'

export const instant = false

export default async function SafariJurnalPage() {
  const rows = await withModuleGuard('safari', 'read', () => listAllJurnal())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Jurnal Harian" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Tambah Jurnal</h2>
        <ActionForm action={createJurnalAction} submitLabel="Simpan Jurnal">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Delegasi ID" name="delegasiId"><input name="delegasiId" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <label className="flex items-center gap-2 text-sm"><input name="kultumDilaksanakan" type="checkbox" className="w-4 h-4" /> Kultum dilaksanakan</label>
            <FormField label="Isi kultum (ops.)" name="kultumIsi"><input name="kultumIsi" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Jumlah jamaah kultum (ops.)" name="kultumJumlahJamaah"><input name="kultumJumlahJamaah" type="number" min="0" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <label className="flex items-center gap-2 text-sm"><input name="imamSubuh" type="checkbox" className="w-4 h-4" /> Imam Subuh</label>
            <label className="flex items-center gap-2 text-sm"><input name="imamDzuhur" type="checkbox" className="w-4 h-4" /> Imam Dzuhur</label>
            <label className="flex items-center gap-2 text-sm"><input name="imamAshar" type="checkbox" className="w-4 h-4" /> Imam Ashar</label>
            <label className="flex items-center gap-2 text-sm"><input name="imamMaghrib" type="checkbox" className="w-4 h-4" /> Imam Maghrib</label>
            <label className="flex items-center gap-2 text-sm"><input name="imamIsya" type="checkbox" className="w-4 h-4" /> Imam Isya</label>
            <div className="sm:col-span-2">
              <FormField label="Catatan umum (ops.)" name="catatanUmum"><textarea name="catatanUmum" rows={2} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            </div>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Jurnal ({rows.length})</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada jurnal" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Tanggal</th><th className="p-3">Delegasi</th><th className="p-3">Kultum</th><th className="p-3">Isi Kultum</th></tr></thead>
              <tbody>
                {rows.map((j) => (
                  <tr key={j.id} className="border-t">
                    <td className="p-3">{new Date(j.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3 font-mono text-xs">{j.delegasiId}</td>
                    <td className="p-3">{j.kultumDilaksanakan ? 'Ya' : 'Tidak'}</td>
                    <td className="p-3">{j.kultumIsi ?? '—'}</td>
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
