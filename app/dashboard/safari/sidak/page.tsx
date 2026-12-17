import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { listDelegasi } from '@/modules/safari/application/safari-operations'
import { listLaporanSidakPage } from '@/modules/safari/presentation/queries/list-laporan-sidak.query'
import { SidakForm } from '@/modules/safari/presentation/components/sidak-form'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

const PEMBUAT_SIDAK = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC']

export default async function SafariSidakPage() {
  const session = await getSession()
  const canCreate = PEMBUAT_SIDAK.includes(session?.user.role ?? '')
  const actor = {
    userId: session?.user.id ?? '',
    role: session?.user.role ?? 'GURU_BANTU',
    accountType: session?.user.accountType,
  }

  const data = await withModuleGuard('safari', 'read', async () => {
    const [sidak, delegasi] = await Promise.all([
      listLaporanSidakPage(actor),
      canCreate
        ? listDelegasi({ page: 1, limit: 100 }, actor)
        : Promise.resolve({ items: [] as Awaited<ReturnType<typeof listDelegasi>>['items'], total: 0 }),
    ])
    return { sidak, delegasi }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const delegasiOptions = data.delegasi.items.map((d) => ({ id: d.id, label: d.namaLengkap }))
  const namaDelegasi = new Map(data.delegasi.items.map((d) => [d.id, d.namaLengkap]))

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Laporan Sidak" />
      {canCreate && (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Tambah Laporan Sidak</h2>
          <SidakForm delegasiOptions={delegasiOptions} />
        </section>
      )}
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Laporan Sidak</h2>
        {data.sidak.items.length === 0 ? <EmptyState title="Belum ada laporan sidak" /> : (
          <ul className="rounded-lg border divide-y text-sm">
            {data.sidak.items.map((s) => (
              <li key={s.id} className="p-3">
                <p className="font-medium">{new Date(s.tanggalSidak).toLocaleDateString('id-ID')} · {namaDelegasi.get(s.delegasiId) ?? s.delegasiId}</p>
                <p className="text-muted-foreground">{s.kondisiKegiatan}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
