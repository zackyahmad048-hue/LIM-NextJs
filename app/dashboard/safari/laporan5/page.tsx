import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listAllLaporan5Public } from '@/modules/safari/application/safari-operations'
import { createLaporan5Action } from '@/modules/safari/presentation/actions/create-laporan5.action'

const JUDUL_LAPORAN = {
  1: 'Laporan I — Jumlah Delegasi, Teknis Pemberangkatan, Lokasi, Titik Dakwah, Titik Mukim, MCK & Fasilitas',
  2: 'Laporan II — Cek Kegiatan, Konsumsi, Ekonomi Masyarakat, Perhatian PC/PW LIM/HIMASAL, Cek Data Delegasi & Mediator, Sowan Tokoh',
  3: 'Laporan III — Tingkat Keagamaan, Teknis Pemantauan, Partisipasi, Perkembangan Kegiatan, Muasyarah & Anjangsana',
  4: 'Laporan IV — Hasil Sidak, Tanggapan Masyarakat, Daya Serap Materi, Perkembangan Program Panitia, Perkembangan Muasyarah',
  5: 'Laporan V — Teknis Penutupan & Pemulangan, Validasi Data Delegasi, Masukan Masyarakat, Tindak Lanjut',
}

export const instant = false

export default async function SafariLaporan5Page() {
  const rows = await withModuleGuard('safari', 'read', () => listAllLaporan5Public())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan — Laporan 5 (I-V)" description="Laporan panitia daerah ke Pusat (PP BSR)" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Laporan Baru</h2>
        <ActionForm action={createLaporan5Action} submitLabel="Simpan Laporan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nomor Laporan" name="nomor">
              <select name="nomor" required className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="">Pilih nomor</option>
                {Object.entries(JUDUL_LAPORAN).map(([num, judul]) => (
                  <option key={num} value={num}>Laporan {num}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
          </div>
          <div className="space-y-4">
            <FormField label="Judul" name="judul"><input name="judul" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Isi Laporan" name="isi"><textarea name="isi" required rows={6} className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Status" name="status">
              <select name="status" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="DRAFT">Draft</option>
                <option value="DIKIRIM">Dikirim ke Pusat</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Laporan 5 (I-V)</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada laporan" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr><th className="p-3">Nomor</th><th className="p-3">Judul</th><th className="p-3">Tanggal</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id} className="border-t">
                    <td className="p-3 font-mono">{l.nomor}</td>
                    <td className="p-3">{l.judul}</td>
                    <td className="p-3">{new Date(l.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        l.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                        l.status === 'DIKIRIM' ? 'bg-blue-100 text-blue-700' :
                        l.status === 'DITERIMA' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>{l.status}</span>
                    </td>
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