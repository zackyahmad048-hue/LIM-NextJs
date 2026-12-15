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
            <FormField label="Jenis Kegiatan" name="jenisKegiatan">
              <select name="jenisKegiatan" required defaultValue="" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="" disabled>Pilih jenis</option>
                <option value="KULTUM">Kultum</option>
                <option value="MUASAROH">Muasaroh</option>
                <option value="IMAM_TARAWIH">Imam Tarawih</option>
                <option value="TPQ_MADIN">TPQ/Madin</option>
                <option value="NGAJI_KUPING">Ngaji Kuping</option>
                <option value="KUPPUR_HAI">Kuppur Hai</option>
                <option value="ZIARAH">Ziarah</option>
                <option value="BAKTIF_SOSIAL">Bakti Sosial</option>
                <option value="KEGIATAN_LAINNYA">Kegiatan Lainnya</option>
              </select>
            </FormField>
            <FormField label="Lokasi" name="lokasi">
              <select name="lokasi" required defaultValue="" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="" disabled>Pilih lokasi</option>
                <option value="TITIK_MUKIM">Titik Mukim</option>
                <option value="TITIK_DAKWAH">Titik Dakwah</option>
              </select>
            </FormField>
            <FormField label="Jumlah Jamaah (ops.)" name="jumlahJamaah"><input name="jumlahJamaah" type="number" min="0" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <div className="sm:col-span-2">
              <FormField label="Kegiatan" name="kegiatan"><textarea name="kegiatan" required rows={3} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            </div>
            <div className="sm:col-span-2">
              <FormField label="Catatan (ops.)" name="catatan"><textarea name="catatan" rows={2} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            </div>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Jurnal ({rows.length})</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada jurnal" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Tanggal</th><th className="p-3">Delegasi</th><th className="p-3">Jenis</th><th className="p-3">Lokasi</th><th className="p-3">Kegiatan</th></tr></thead>
              <tbody>
                {rows.map((j) => (
                  <tr key={j.id} className="border-t">
                    <td className="p-3">{new Date(j.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3 font-mono text-xs">{j.delegasiId}</td>
                    <td className="p-3">{j.jenisKegiatan}</td>
                    <td className="p-3">{j.lokasi}</td>
                    <td className="p-3">{j.kegiatan}</td>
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
