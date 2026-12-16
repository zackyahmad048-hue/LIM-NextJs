import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isPanitiaManager, isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { listJurnalSafari } from '@/modules/safari/presentation/queries/list-jurnal-safari.query'
import { daftarBelumMengisiPage } from '@/modules/safari/presentation/queries/daftar-belum-mengisi.query'
import { listDelegasiSafariPage } from '@/modules/safari/presentation/queries/list-delegasi-safari.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { JurnalForm } from '@/modules/safari/presentation/components/jurnal-form'
import { JurnalDeleteForm } from '@/modules/safari/presentation/components/jurnal-delete-form'
import { ApiError } from '@/lib/api/errors'
import { hariIniWibUtc } from '@/modules/safari/application/jurnal-safari'

export const instant = false

export default async function SafariJurnalPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>
}) {
  const params = await searchParams
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false
  const canDelete = session ? isOwnerOrSekretariat(session.user.role) : false
  const isDelegasi = session?.user.role === 'DELEGASI_SAFARI_DAERAH'

  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = {
      userId: session!.user.id,
      role: session!.user.role,
      isPanitiaManager: manager,
      canDeleteSent: canDelete,
    }
    const [list, belum, delegasiRows, panitiaRows] = await Promise.all([
      listJurnalSafari({ page: 1, limit: 50 }),
      daftarBelumMengisiPage(actor, hariIniWibUtc()).catch((e: unknown) => {
        if (e instanceof ApiError && e.code === 'FORBIDDEN') return []
        throw e
      }),
      manager && !isDelegasi ? listDelegasiSafariPage({ page: 1, limit: 200 }) : Promise.resolve(null),
      manager && !isDelegasi
        ? listPanitiaSafariDaerah({ userId: session!.user.id, isPanitiaManager: true }, { status: 'semua' })
        : Promise.resolve([]),
    ])
    return { list, belum, delegasiRows, panitiaRows }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.list.rows
  const editing = manager && params.edit ? rows.find((r) => r.id === params.edit) : undefined
  const panitiaById = new Map(data.panitiaRows.map((p) => [p.id, p]))
  const delegasiOptions = (data.delegasiRows?.rows ?? []).map((d) => ({
    id: d.id,
    label: `${d.namaLengkap} — ${d.panitiaSafariDaerahId ? (panitiaById.get(d.panitiaSafariDaerahId)?.kodeIndeks ?? 'tanpa panitia') : 'tanpa panitia'}`,
  }))

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Jurnal Harian" />

      <section className="max-w-3xl space-y-3">
        {editing ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Perbaiki Jurnal ({new Date(editing.tanggal).toLocaleDateString('id-ID')})</h2>
              <Link href="/dashboard/safari/jurnal" className="text-sm text-primary hover:underline">Batal</Link>
            </div>
            <JurnalForm
              mode="edit"
              initial={editing}
              isDelegasi={false}
            />
          </>
        ) : (
          <>
            <h2 className="font-medium">Tambah Jurnal</h2>
            <JurnalForm
              mode="create"
              isDelegasi={isDelegasi}
              manager={manager}
              delegasiOptions={delegasiOptions}
            />
            <p className="text-xs text-muted-foreground">Jurnal langsung terkirim dan tidak dapat diubah delegasi setelah tersimpan.</p>
          </>
        )}
      </section>

      {data.belum.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-medium">Belum Mengisi Jurnal Hari Ini ({data.belum.length})</h2>
          <ul className="list-inside list-disc text-sm">
            {data.belum.map((b) => (
              <li key={b.delegasiId}>{b.namaLengkap}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Jurnal ({data.list.total})</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada jurnal" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Tanggal</th><th className="p-3">Delegasi</th><th className="p-3">Kultum</th><th className="p-3">Isi Kultum</th><th className="p-3">Aksi</th></tr></thead>
              <tbody>
                {rows.map((j) => (
                  <tr key={j.id} className="border-t">
                    <td className="p-3">{new Date(j.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3 font-mono text-xs">{j.delegasiId}</td>
                    <td className="p-3">{j.kultumDilaksanakan ? 'Ya' : 'Tidak'}</td>
                    <td className="p-3">{j.kultumIsi ?? '—'}</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-2">
                        {manager && (
                          <Link href={`/dashboard/safari/jurnal?edit=${j.id}`} className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted">Perbaiki</Link>
                        )}
                        {canDelete && <JurnalDeleteForm jurnalId={j.id} />}
                      </span>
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