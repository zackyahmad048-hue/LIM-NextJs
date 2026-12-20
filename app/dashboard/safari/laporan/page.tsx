import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isOwner, isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { listLaporanSafari } from '@/modules/safari/presentation/queries/list-laporan-safari.query'
import { getLaporanSafari } from '@/modules/safari/presentation/queries/get-laporan-safari.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { getUserPanitia } from '@/modules/safari/presentation/queries/get-user-panitia.query'
import { LaporanForm } from '@/modules/safari/presentation/components/laporan-form'
import { LaporanStatusActions } from '@/modules/safari/presentation/components/laporan-status-actions'
import { LaporanDetailDialog } from '@/modules/safari/presentation/components/laporan-detail-dialog'
import { ApiError } from '@/lib/api/errors'
import { isJenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.schema'
import { modeBuka } from '@/modules/safari/presentation/mode-buka'
import { JENIS_LAPORAN_SAFARI, LAPORAN_SAFARI_JUDUL, type JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'
export const instant = false

export default async function SafariLaporanPage({
  searchParams,
}: {
  searchParams: Promise<{ jenis?: string; edit?: string; detail?: string }>
}) {
  const params = await searchParams
  const jenis: JenisLaporanSafari = params.jenis && isJenisLaporanSafari(params.jenis) ? params.jenis : 'I'
  // ?edit= dan ?detail= bersama: form ubah yang menang, dialog tidak dibaca.
  const buka = modeBuka(params)
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false
  const canDelete = session ? isOwner(session.user.role) : false

  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = { userId: session!.user.id, isPanitiaManager: manager }
    const [list, panitiaRows, userPanitia, detail] = await Promise.all([
      listLaporanSafari(jenis, { page: 1, limit: 50 }),
      manager ? listPanitiaSafariDaerah(actor, { status: 'aktif' }) : Promise.resolve([]),
      !manager ? getUserPanitia(session!.user.id) : Promise.resolve(null),
      // Dibaca langsung dengan id, bukan dicari di daftar yang tampil.
      buka === 'detail'
        ? getLaporanSafari(jenis, params.detail!).catch((e: unknown) => {
            if (e instanceof ApiError && e.code === 'NOT_FOUND') return null
            throw e
          })
        : Promise.resolve(null),
    ])
    return { list, panitiaRows, userPanitia, detail }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const { list, panitiaRows, userPanitia, detail } = data
  const userPanitiaId = userPanitia?.id ?? null
  // Kode committees milik aktor ikut dipetakan supaya kolom tabel tidak menampilkan id mentah.
  const kodePanitia = new Map(panitiaRows.map((p) => [p.id, p.kodeIndeks]))
  if (userPanitia?.kodeIndeks) kodePanitia.set(userPanitia.id, userPanitia.kodeIndeks)
  // Pengelola boleh memperbaiki laporan terkirim (CRU, audit before/after); panitia hanya DRAFT.
  const editing = params.edit
    ? list.rows.find((r) => r.id === params.edit && (r.status === 'DRAFT' || manager))
    : undefined

  const canForm = manager || (session?.user.role === 'PANITIA_SAFARI_DAERAH' && !!userPanitiaId)
  /** Baris milik panitia aktor saja (bukan seluruh unit) boleh diubah/dikirim. */
  const canManageRow = (panitiaId: string) => manager || (!!userPanitiaId && userPanitiaId === panitiaId)

  /** Tautan dalam halaman ini; jenis selalu ikut supaya tidak berpindah tab laporan. */
  const hrefLaporan = (override: Partial<Record<'jenis' | 'edit' | 'detail', string>> = {}) => {
    const qs = new URLSearchParams()
    for (const [key, value] of Object.entries({ jenis, ...override })) {
      if (value) qs.set(key, value)
    }
    return `/dashboard/safari/laporan?${qs.toString()}`
  }

  // Navigasi sebelumnya/berikutnya mengikuti urutan daftar yang sedang tampil.
  const urutanDetail = detail ? list.rows.findIndex((r) => r.id === detail.id) : -1
  const detailSebelumnya = urutanDetail > 0 ? list.rows[urutanDetail - 1] : undefined
  const detailBerikutnya =
    urutanDetail >= 0 && urutanDetail < list.rows.length - 1 ? list.rows[urutanDetail + 1] : undefined

  const getPanitiaKode = (panitiaId: string) => kodePanitia.get(panitiaId) ?? panitiaId

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Laporan" />
      {detail ? (
        <LaporanDetailDialog
          row={detail}
          jenis={jenis}
          canEdit={(detail.status === 'DRAFT' || manager) && canManageRow(detail.panitiaSafariDaerahId)}
          canKirim={detail.status === 'DRAFT' && canManageRow(detail.panitiaSafariDaerahId)}
          canHapus={canDelete}
          closeHref={hrefLaporan()}
          editHref={hrefLaporan({ edit: detail.id })}
          prevHref={detailSebelumnya ? hrefLaporan({ detail: detailSebelumnya.id }) : undefined}
          nextHref={detailBerikutnya ? hrefLaporan({ detail: detailBerikutnya.id }) : undefined}
          posisi={urutanDetail >= 0 ? urutanDetail + 1 : undefined}
          total={urutanDetail >= 0 ? list.rows.length : undefined}
          panitiaLabel={getPanitiaKode(detail.panitiaSafariDaerahId)}
        />
      ) : null}
      <nav className="flex flex-wrap gap-2 text-sm">
        {JENIS_LAPORAN_SAFARI.map((j) => (
          <Link
            key={j}
            href={`/dashboard/safari/laporan?jenis=${j}`}
            className={j === jenis ? 'rounded-md bg-primary px-3 py-1 text-primary-foreground' : 'rounded-md border px-3 py-1 hover:bg-muted'}
          >
            Laporan {j}
          </Link>
        ))}
      </nav>
      <h2 className="font-medium">{LAPORAN_SAFARI_JUDUL[jenis]}</h2>

      {canForm && (
        <section className="max-w-2xl space-y-3">
          {editing ? (
            <>
              <div className="flex items-center justify-between">
                <h3 className="font-medium">
                  Ubah Laporan Periode {editing.periode}
                  {editing.status === 'DIKIRIM' ? ' (terkirim)' : ''}
                </h3>
                <Link href={`/dashboard/safari/laporan?jenis=${jenis}`} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary hover:bg-muted">Batal</Link>
              </div>
              <LaporanForm
                jenis={jenis}
                panitiaOptions={manager ? panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` })) : null}
                initial={editing}
                terkirim={editing.status === 'DIKIRIM'}
              />
            </>
          ) : (
            <>
              <h3 className="font-medium">Simpan Draft Laporan {jenis}</h3>
              <LaporanForm
                jenis={jenis}
                panitiaOptions={manager ? panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` })) : null}
              />
            </>
          )}
        </section>
      )}

      <section className="space-y-3">
        <h3 className="font-medium">Daftar Laporan {jenis} ({list.total})</h3>
        {list.rows.length === 0 ? <EmptyState title="Belum ada laporan" /> : (
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Periode</th><th className="p-3">Panitia</th><th className="p-3">Status</th><th className="p-3">Diperbarui</th><th className="p-3">Aksi</th></tr></thead>
              <tbody>
                {list.rows.map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-3">{r.periode}</td>
                    <td className="p-3">{getPanitiaKode(r.panitiaSafariDaerahId)}</td>
                    <td className="p-3">{r.status === 'DIKIRIM' ? 'Terkirim' : 'Draft'}</td>
                    <td className="p-3">{new Date(r.updatedAt).toLocaleDateString('id-ID')}</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-2">
                        <Link href={hrefLaporan({ detail: r.id })} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary hover:bg-muted">
                          Lihat
                        </Link>
                        {(r.status === 'DRAFT' || manager) && canManageRow(r.panitiaSafariDaerahId) && (
                          <Link href={hrefLaporan({ edit: r.id })} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary hover:bg-muted">
                            Ubah
                          </Link>
                        )}
                        <LaporanStatusActions
                          jenis={jenis}
                          id={r.id}
                          status={r.status}
                          canKirim={canManageRow(r.panitiaSafariDaerahId)}
                          canHapusDraft={canDelete}
                          canHapusTerkirim={canDelete}
                        />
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
