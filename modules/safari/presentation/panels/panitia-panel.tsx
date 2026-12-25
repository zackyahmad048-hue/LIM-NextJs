import Link from 'next/link'
import { EmptyState } from '@/components/data/states'
import { FilterBar, type ActiveFilterChip } from '@/components/data/filter-bar'
import { FormField } from '@/components/forms/form-field'
import { NativeSelect } from '@/components/forms/native-select'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { withModuleGuard, getSession } from '@/lib/auth'
import { loadAuthzSubject } from '@/lib/auth-subject'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import {
  availableUnitOptions,
  listPanitiaSafariDaerah,
  type PanitiaStatusFilter,
} from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { listUnits } from '@/modules/kepengurusan/presentation/queries/list-unit.query'
import { PanitiaForm } from '@/modules/safari/presentation/components/panitia-form'
import { PanitiaTable } from '@/modules/safari/presentation/components/panitia-table'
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

  const resetHref = '/dashboard/safari/delegasi?tab=panitia'
  const activeFilters: ActiveFilterChip[] = []
  if (filter.q) activeFilters.push({ key: 'q', label: `Cari: ${filter.q}`, removeHref: `/dashboard/safari/delegasi?tab=panitia&tingkat=${encodeURIComponent(filter.tingkat)}&status=${encodeURIComponent(filter.status)}` })
  if (filter.tingkat) activeFilters.push({ key: 'tingkat', label: `Tingkat: ${filter.tingkat}`, removeHref: `/dashboard/safari/delegasi?tab=panitia&q=${encodeURIComponent(filter.q)}&status=${encodeURIComponent(filter.status)}` })
  if (filter.status !== 'semua') activeFilters.push({ key: 'status', label: `Status: ${filter.status}`, removeHref: `/dashboard/safari/delegasi?tab=panitia&q=${encodeURIComponent(filter.q)}&tingkat=${encodeURIComponent(filter.tingkat)}&status=semua` })

  return (
    <div className="space-y-6">

      {canManage && editing && (
        <section className="max-w-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">Ubah Panitia: {editing.nama}</h2>
            <Link href="/dashboard/safari/delegasi?tab=panitia" className="text-sm text-primary-text hover:underline">Batal</Link>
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

      <form method="get">
        <input type="hidden" name="tab" value="panitia" />
        <FilterBar activeCount={activeFilters.length} activeFilters={activeFilters} resetHref={resetHref} panelClassName="md:grid-cols-2 lg:grid-cols-4">
          <FormField label="Cari" name="q">
            <Input id="q" name="q" type="search" defaultValue={filter.q} placeholder="Kode indeks atau nama" />
          </FormField>
          <FormField label="Tingkat" name="tingkat">
            <NativeSelect id="tingkat" name="tingkat" defaultValue={filter.tingkat}>
              <option value="">Semua tingkat</option>
              <option value="PP">PP</option>
              <option value="PW">PW</option>
              <option value="PC">PC</option>
              <option value="BIDANG_PP">Bidang PP</option>
            </NativeSelect>
          </FormField>
          <FormField label="Status" name="status">
            <NativeSelect id="status" name="status" defaultValue={filter.status}>
              <option value="semua">Semua status</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </NativeSelect>
          </FormField>
          <div className="hidden md:flex md:items-end md:gap-2">
            <Button type="submit" className="md:w-auto">Terapkan</Button>
            <Link href={resetHref} className={cn(buttonVariants({ variant: 'outline' }), 'md:w-auto')}>Reset</Link>
          </div>
        </FilterBar>
      </form>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Panitia ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada panitia" description="Belum ada panitia yang cocok dengan filter." />
        ) : (
          <PanitiaTable rows={rows.map((r) => ({ id: r.id, kodeIndeks: r.kodeIndeks, nama: r.nama, unitName: r.unitName, tingkat: r.tingkat, status: r.status as 'aktif' | 'nonaktif', canManage: canManageRow(r.unitId), editHref: !r.deletedAt && canManageRow(r.unitId) ? `/dashboard/safari/delegasi?tab=panitia&edit=${r.id}` : undefined }))} />
        )}
      </section>
    </div>
  )
}
