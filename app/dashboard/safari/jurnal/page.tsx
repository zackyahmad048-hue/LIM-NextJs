import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { TransitionButton } from '@/components/forms/transition-button'
import { withModuleGuard } from '@/lib/auth'
import { listAllJurnal } from '@/modules/safari/presentation/queries/list-jurnal.query'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import { approveJurnalAction } from '@/modules/safari/presentation/actions/approve-jurnal.action'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default async function SafariJurnalPage() {
  const rows = await withModuleGuard('safari', 'read', () => listAllJurnal())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan — Jurnal Harian" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Kirim Jurnal</h2>
        <ActionForm action={createJurnalAction} submitLabel="Kirim Jurnal">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Delegasi ID" name="delegasiId"><input name="delegasiId" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Jenis Kegiatan" name="jenisKegiatan">
              <select name="jenisKegiatan" required className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="">Pilih jenis kegiatan</option>
                <optgroup label="Kegiatan Prioritas">
                  <option value="KULTUM">Kultum usai Tarawih</option>
                  <option value="MUASAROH">Muasyaroh</option>
                </optgroup>
                <optgroup label="Kegiatan Penunjang">
                  <option value="IMAM_TARAWIH">Imam Tarawih</option>
                  <option value="TPQ_MADIN">TPQ / Madin</option>
                  <option value="NGAJI_KUPING">Ngaji Kuping</option>
                  <option value="KUPPUR_HAI">Kuliah Subuh (Kulsub)</option>
                  <option value="ZIARAH">Ziarah</option>
                  <option value="BAKTIF_SOSIAL">Bakti Sosial</option>
                  <option value="KEGIATAN_LAINNYA">Kegiatan Lainnya</option>
                </optgroup>
              </select>
            </FormField>
            <FormField label="Lokasi" name="lokasi">
              <select name="lokasi" required className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="">Pilih lokasi</option>
                <option value="TITIK_MUKIM">Titik Mukim</option>
                <option value="TITIK_DAKWAH">Titik Dakwah</option>
              </select>
            </FormField>
            <FormField label="Jumlah jamaah (ops.)" name="jumlahJamaah"><input name="jumlahJamaah" type="number" min={0} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
          </div>
          <div className="space-y-4">
            <FormField label="Kegiatan" name="kegiatan"><textarea name="kegiatan" required rows={3} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Catatan (ops.)" name="catatan"><textarea name="catatan" rows={2} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Jurnal</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada jurnal" /> : (
          <ul className="rounded-lg border divide-y text-sm">
            {rows.map((j) => (
              <li key={j.id} className="flex items-start justify-between gap-4 p-3">
                <div>
                  <p className="font-medium">{new Date(j.tanggal).toLocaleDateString('id-ID')} · delegasi {j.delegasiId}</p>
                  <p className="text-muted-foreground">{j.kegiatan}</p>
                  <p className="text-xs text-muted-foreground">
                    {j.jenisKegiatan} · {j.lokasi}
                    {j.jumlahJamaah !== null && ` · Jamaah: ${j.jumlahJamaah}`}
                  </p>
                </div>
                <TransitionButton action={approveJurnalAction} id={j.delegasiId} fieldName="delegasiId" label="Approve" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
