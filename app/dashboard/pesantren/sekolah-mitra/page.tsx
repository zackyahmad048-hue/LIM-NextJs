import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Sekolah Mitra' }
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withRequiredSessionTenant } from '@/lib/auth'
import { listSekolahMitra } from '@/modules/pesantren-ramadan/presentation/queries/list-sekolah-mitra.query'
import { createSekolahMitraAction } from '@/modules/pesantren-ramadan/presentation/actions/create-sekolah-mitra.action'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default async function PesantrenSekolahPage() {
  const sekolah = await withRequiredSessionTenant(() => listSekolahMitra())
  return (
    <div className="space-y-8">
      <PageHeader title="Pesantren Ramadan — Sekolah Mitra" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Tambah Sekolah Mitra</h2>
        <ActionForm action={createSekolahMitraAction} submitLabel="Simpan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nama sekolah" name="namaSekolah"><input name="namaSekolah" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Jenjang" name="jenjang">
              <select name="jenjang" required className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="SD">SD</option><option value="SMP">SMP</option><option value="SMA">SMA</option><option value="PERGURUAN_TINGGI">Perguruan tinggi</option>
              </select>
            </FormField>
            <FormField label="Alamat" name="alamat"><input name="alamat" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="PIC nama" name="picNama"><input name="picNama" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="PIC no HP" name="picNoHp"><input name="picNoHp" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="PIC jabatan (ops.)" name="picJabatan"><input name="picJabatan" className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
          </div>
        </ActionForm>
      </section>
      <section className="max-w-2xl space-y-2">
        <h2 className="font-medium">Bank Materi</h2>
        <p className="text-sm text-muted-foreground">Kelola materi di halaman <a className="underline" href="/dashboard/pesantren/bank-materi">Bank materi</a>.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Sekolah Mitra</h2>
        {sekolah.length === 0 ? <EmptyState title="Belum ada sekolah mitra" /> : (
          <ul className="rounded-lg border divide-y text-sm">
            {sekolah.map((s) => <li key={s.id} className="p-3">{s.namaSekolah} <span className="text-muted-foreground">· {s.jenjang}</span></li>)}
          </ul>
        )}
      </section>
    </div>
  )
}
