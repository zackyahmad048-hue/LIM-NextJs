import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { loadAuthzSubject } from '@/lib/auth-subject'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import Link from 'next/link'
import {
  availableUnitOptions,
  listPanitiaSafariDaerah,
  type PanitiaStatusFilter,
} from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { listUnits } from '@/modules/kepengurusan/presentation/queries/list-unit.query'
import { PanitiaForm } from '@/modules/safari/presentation/components/panitia-form'
import { PanitiaStatusActions } from '@/modules/safari/presentation/components/panitia-status-actions'
import type { Role } from '@/generated/client'


const ROLE_TANPA_AKSES_PANITIA = new Set<Role>(['PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH'])

function parseStatus(value: string | undefined): PanitiaStatusFilter {
  return value === 'aktif' || value === 'nonaktif' ? value : 'semua'
}

export default async function PanitiaSafariDaerahPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  // Dipanggil dari hub bertab, jadi searchParams bentuk luas; key yang dipakai disaring di sini.
  const semua = await searchParams
  const params = {
    q: typeof semua.q === 'string' ? semua.q : undefined,
    tingkat: typeof semua.tingkat === 'string' ? semua.tingkat : undefined,
    status: typeof semua.status === 'string' ? semua.status : undefined,
    edit: typeof semua.edit === 'string' ? semua.edit : undefined,
  }
  const session = await getSession()
  const subject = session ? await loadAuthzSubject(session.user) : null
  const manager = session ? isPanitiaManager(session.user.role) : false
  const bolehLihat =
    manager ||
    (subject?.unitId != null && session != null && !ROLE_TANPA_AKSES_PANITIA.has(session.user.role))

  if (!bolehLihat) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke data Panitia Safari Daerah." />
  }

  const filter = {
    q: params.q ?? '',
    tingkat: params.tingkat ?? '',
    status: parseStatus(params.status),
  }
  const actorUnitId = subject?.unitId ?? null
  const canManage = manager || actorUnitId !== null
  const canManageRow = (unitId: string | null) => manager || (actorUnitId !== null && unitId === actorUnitId)

  // Semua pengambilan data di dalam withModuleGuard agar tenant context
  // (app.user_id untuk RLS) terpasang — di luar itu RLS menolak semua baris.
  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = { userId: session!.user.id, isPanitiaManager: manager }
    const [rows, allVisibleRows, allUnits] = await Promise.all([
      listPanitiaSafariDaerah(actor, {
        q: filter.q || undefined,
        tingkat: filter.tingkat || undefined,
        status: filter.status,
      }),
      canManage ? listPanitiaSafariDaerah(actor, { status: 'semua' }) : Promise.resolve([]),
      canManage ? listUnits() : Promise.resolve([]),
    ])
    return { rows, allVisibleRows, allUnits }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  const { rows, allVisibleRows, allUnits } = data
  const unitOptions = availableUnitOptions(
    allUnits.map((u) => ({ id: u.id, namaUnit: u.namaUnit, levelCode: u.levelCode })),
    allVisibleRows,
    { isPanitiaManager: manager, actorUnitId },
  )
  const editing = params.edit
    ? allVisibleRows.find((r) => r.id === params.edit && !r.deletedAt && canManageRow(r.unitId))
    : undefined

  const inputClass = 'rounded-md border bg-transparent px-3 py-2 text-sm'

  return (
    <div className="space-y-6">

      {canManage && editing && (
        <section className="max-w-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">Ubah Panitia: {editing.nama}</h2>
            <Link href="/dashboard/safari/delegasi?tab=panitia" className="text-sm text-primary hover:underline">Batal</Link>
          </div>
          <PanitiaForm
            unitOptions={[]}
            kodeReadOnly={!manager}
            initial={{
              id: editing.id,
              nama: editing.nama,
              kodeIndeks: editing.kodeIndeks,
              unitId: editing.unitId ?? '',
              unitLabel: editing.unitName,
            }}
          />
        </section>
      )}

      {canManage && !editing && (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Buat Panitia</h2>
          {unitOptions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Tidak ada unit yang bisa dibuatkan panitia baru. Unit yang sudah punya panitia aktif tidak bisa dipilih;
              panitia nonaktif pada unit akan dipulihkan saat unit itu dipilih.
            </p>
          ) : (
            <PanitiaForm unitOptions={unitOptions} kodeReadOnly={false} />
          )}
        </section>
      )}

      <form method="get" className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-sm">
          <span className="block">Cari</span>
          <input name="q" type="search" defaultValue={filter.q} placeholder="Kode indeks atau nama" className={inputClass} />
        </label>
        <label className="space-y-1 text-sm">
          <span className="block">Tingkat</span>
          <select name="tingkat" defaultValue={filter.tingkat} className={inputClass}>
            <option value="">Semua tingkat</option>
            <option value="PP">PP</option>
            <option value="PW">PW</option>
            <option value="PC">PC</option>
            <option value="BIDANG_PP">Bidang PP</option>
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="block">Status</span>
          <select name="status" defaultValue={filter.status} className={inputClass}>
            <option value="semua">Semua status</option>
            <option value="aktif">Aktif</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
        </label>
        <button type="submit" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">
          Terapkan
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Panitia ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada panitia" description="Belum ada panitia yang cocok dengan filter." />
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="p-3">Kode Indeks</th>
                  <th className="p-3">Nama</th>
                  <th className="p-3">Unit</th>
                  <th className="p-3">Tingkat</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-3 font-mono">{r.kodeIndeks}</td>
                    <td className="p-3">{r.nama}</td>
                    <td className="p-3">{r.unitName}</td>
                    <td className="p-3">{r.tingkat}</td>
                    <td className="p-3">
                      <span
                        className={
                          r.status === 'aktif'
                            ? 'rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success'
                            : 'rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground'
                        }
                      >
                        {r.status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="p-3">
                      {canManageRow(r.unitId) ? (
                        <div className="flex flex-wrap items-center gap-2">
                          {!r.deletedAt && (
                            <Link
                              href={`/dashboard/safari/delegasi?tab=panitia&edit=${r.id}`}
                              className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted"
                            >
                              Ubah
                            </Link>
                          )}
                          <PanitiaStatusActions panitiaId={r.id} status={r.status} />
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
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
