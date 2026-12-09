import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession } from '@/lib/auth'
import { listJurnalHarian, listDelegasi, type PilihanJurnal } from '@/modules/fresh-start/application/jurnal-service'
import { upsertJurnalAction } from '@/modules/fresh-start/presentation/actions/jurnal.action'
import { JurnalForm } from '@/modules/fresh-start/presentation/components/jurnal-form'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

export default async function JurnalPage({ searchParams }: { searchParams: Promise<{ tanggal: string }> }) {
  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />

  const { tanggal } = await searchParams
  const tanggalDate = new Date(tanggal)
  if (Number.isNaN(tanggalDate.getTime())) {
    return <EmptyState title="Tanggal tidak valid" description="Parameter tanggal tidak boleh kosong." />
  }

  const [pilihanDelegasi, jurnal] = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    (db) => Promise.all([listDelegasi(db), listJurnalHarian(tanggalDate, db)]),
  )

  const delegasiMap = new Map(
    pilihanDelegasi.map((d) => [d.id, d.namaDelegasi])
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Jurnal Harian Safari Ramadan"
        description={`Tanggal: ${tanggalDate.toLocaleDateString('id-ID')}`}
        actions={
          <a href={`/dashboard/fresh/laporan?tanggal=${tanggal}`} className="text-sm underline">
            Kembali ke Laporan
          </a>
        }
      />

      <section className="space-y-3">
        <h2 className="font-medium">Input Jurnal</h2>
        <JurnalForm tanggal={tanggalDate} action={upsertJurnalAction} delegasi={pilihanDelegasi} />
      </section>

      {jurnal.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-medium">Jurnal hari ini</h3>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr className="border-b">
                  <th className="p-3">Delegasi</th>
                  <th className="p-3">Kultum</th>
                  <th className="p-3">Muasyaroh</th>
                  <th className="p-3">Imam</th>
                  <th className="p-3">TPQ</th>
                </tr>
              </thead>
              <tbody>
                {jurnal.map((item: PilihanJurnal) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">{delegasiMap.get(item.delegasiId) || '-'}</td>
                    <td className="p-3">
                      {item.kultumDilaksanakan ? '✓' : '—'}
                      {item.kultumJumlahJamaah && ` (${item.kultumJumlahJamaah} jamaah)`}
                    </td>
                    <td className="p-3">{item.muasyarohDilaksanakan ? '✓' : '—'}</td>
                    <td className="p-3">
                      {[item.imamSubuh, item.imamDzuhur, item.imamAshar, item.imamMaghrib, item.imamIsya]
                        .map((v) => (v ? '✓' : '—'))
                        .join(' ')}
                    </td>
                    <td className="p-3">
                      {item.mengajarTpqDilaksanakan ? `✓ (${item.jumlahSantriTpq} santri)` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}