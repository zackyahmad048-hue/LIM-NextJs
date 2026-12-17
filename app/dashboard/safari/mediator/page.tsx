import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { listAllMediatorPublic } from '@/modules/safari/application/safari-operations'
import { MediatorForm } from '@/modules/safari/presentation/components/mediator-form'

export const instant = false

const PEMBUAT_MEDIATOR = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH']

export default async function SafariMediatorPage() {
  const session = await getSession()
  const canCreate = PEMBUAT_MEDIATOR.includes(session?.user.role ?? '')

  const rows = await withModuleGuard('safari', 'read', () => listAllMediatorPublic())
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  return (
    <div className="space-y-6">
      <PageHeader title="Safari Ramadan: Mediator" description="Penghubung delegasi dengan masyarakat" />
      {canCreate && (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Tambah Mediator</h2>
          <MediatorForm />
        </section>
      )}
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
