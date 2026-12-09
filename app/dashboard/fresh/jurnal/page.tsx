import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession } from '@/lib/auth'
import { listJurnalHarian, listDelegasi, type PilihanJurnal } from '@/modules/fresh-start/application/jurnal-service'
import { listPanitiaSafari } from '@/modules/fresh-start/application/laporan-service'
import { findAkunByEmail } from '@/modules/fresh-start/application/akun-service'
import { bisaIsiPanitiaManaPun } from '@/modules/fresh-start/application/panitia-akses'
import { upsertJurnalAction, tambahDelegasiAction } from '@/modules/fresh-start/presentation/actions/jurnal.action'
import { JurnalForm } from '@/modules/fresh-start/presentation/components/jurnal-form'
import { DelegasiForm } from '@/modules/fresh-start/presentation/components/delegasi-form'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

export default async function JurnalPage({ searchParams }: { searchParams: Promise<{ tanggal: string }> }) {
  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />

  const { tanggal } = await searchParams
  const parsedTanggal = tanggal ? new Date(tanggal) : new Date()
  const tanggalDate = Number.isNaN(parsedTanggal.getTime()) ? new Date() : parsedTanggal

  const pengelola = bisaIsiPanitiaManaPun(session.user.role)
  const { pilihanDelegasi, jurnal, panitiaPilihan } = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    async (db) => {
      const akun = pengelola ? null : await findAkunByEmail(session.user.email, db)
      const ownPanitiaId = akun?.panitiaSafariDaerahId ?? null
      const [delegasi, daftarJurnal, semuaPanitia] = await Promise.all([
        listDelegasi(db),
        listJurnalHarian(tanggalDate, db),
        listPanitiaSafari(db),
      ])
      return {
        pilihanDelegasi: delegasi,
        jurnal: daftarJurnal,
        panitiaPilihan: pengelola
          ? semuaPanitia
          : ownPanitiaId
            ? semuaPanitia.filter((item) => item.id === ownPanitiaId)
            : [],
      }
    },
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
          <a href={`/dashboard/fresh/laporan?tanggal=${tanggalDate.toISOString().split('T')[0]}`} className="text-sm underline">
            Kembali ke Laporan
          </a>
        }
      />

      <section className="space-y-3">
        <h2 className="font-medium">Tambah Delegasi</h2>
        <DelegasiForm action={tambahDelegasiAction} panitia={panitiaPilihan} />
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Input Jurnal</h2>
        {pilihanDelegasi.length === 0 ? (
          <EmptyState
            title="Belum ada delegasi"
            description="Tambahkan delegasi pada formulir di atas terlebih dahulu, lalu isi jurnalnya di sini."
          />
        ) : (
          <JurnalForm tanggal={tanggalDate} action={upsertJurnalAction} delegasi={pilihanDelegasi} />
        )}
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