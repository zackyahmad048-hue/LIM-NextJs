import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { listTitikMukim } from '@/modules/safari/presentation/queries/list-titik-mukim.query'
import { TitikMukimForm } from '@/modules/safari/presentation/components/titik-mukim-form'

export const instant = false

const PEMBUAT_TITIK = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH']

export default async function SafariTitikMukimPage() {
  const session = await getSession()
  const canCreate = PEMBUAT_TITIK.includes(session?.user.role ?? '')

  const rows = await withModuleGuard('safari', 'read', () => listTitikMukim())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan: Titik Mukim" description="Tempat tinggal delegasi (rumah mediator, gedung TPQ, dll)" />
      {canCreate && (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Tambah Titik Mukim</h2>
          <TitikMukimForm />
        </section>
      )}
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Titik Mukim</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada titik mukim" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">Wilayah</th><th className="p-3">Dusun</th><th className="p-3">PIC</th></tr></thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.id} className="border-t">
                    <td className="p-3">{t.nama}</td>
                    <td className="p-3">{t.kabupaten}, {t.provinsi}</td>
                    <td className="p-3">{t.dusun ?? '-'}</td>
                    <td className="p-3">{t.picNama ?? '-'}</td>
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
