import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { listTitikDakwah } from '@/modules/safari/presentation/queries/list-titik-dakwah.query'
import { listTitikMukim } from '@/modules/safari/presentation/queries/list-titik-mukim.query'
import { TitikDakwahForm } from '@/modules/safari/presentation/components/titik-dakwah-form'

export const instant = false

const PEMBUAT_TITIK = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH']

export default async function SafariTitikDakwahPage() {
  const session = await getSession()
  const canCreate = PEMBUAT_TITIK.includes(session?.user.role ?? '')

  const data = await withModuleGuard('safari', 'read', async () => {
    const [rows, mukimRows] = await Promise.all([listTitikDakwah(), listTitikMukim()])
    return { rows, mukimRows }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const titikMukimOptions = data.mukimRows.map((t) => ({ id: t.id, label: `${t.nama} (${t.kabupaten})` }))

  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan: Titik Dakwah" description="Tempat kegiatan dakwah (masjid, mushola, langgar)" />
      {canCreate && (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Tambah Titik Dakwah</h2>
          <TitikDakwahForm titikMukimOptions={titikMukimOptions} />
        </section>
      )}
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Titik Dakwah</h2>
        {data.rows.length === 0 ? <EmptyState title="Belum ada titik dakwah" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">Tipe</th><th className="p-3">Wilayah</th><th className="p-3">PIC</th></tr></thead>
              <tbody>
                {data.rows.map((t) => (
                  <tr key={t.id} className="border-t">
                    <td className="p-3">{t.nama}</td>
                    <td className="p-3">{t.tipeDakwah}</td>
                    <td className="p-3">{t.kabupaten}, {t.provinsi}</td>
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
