import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Jurnal Harian' }
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { FilterBar } from '@/components/data/filter-bar'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isOwner, isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/forms/native-select'
import { Button, buttonVariants } from '@/components/ui/button'
import { FormField } from '@/components/forms/form-field'
import { cn } from '@/lib/utils'
import {
  listJurnalSafari,
  parseFilterJurnal,
  queryStringJurnal,
  rentangRoster,
  type JurnalFilterInput,
  type JurnalKunciTambahan,
} from '@/modules/safari/presentation/queries/list-jurnal-safari.query'
import { getJurnalDetailSafari } from '@/modules/safari/presentation/queries/get-jurnal-safari.query'
import { modeBuka } from '@/modules/safari/presentation/mode-buka'
import { rosterJurnalSafari } from '@/modules/safari/presentation/queries/roster-jurnal-safari.query'
import { daftarBelumMengisiPage } from '@/modules/safari/presentation/queries/daftar-belum-mengisi.query'
import { listDelegasiSafariPage } from '@/modules/safari/presentation/queries/list-delegasi-safari.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { JurnalForm } from '@/modules/safari/presentation/components/jurnal-form'
import { JurnalDeleteForm } from '@/modules/safari/presentation/components/jurnal-delete-form'
import { JurnalTable } from '@/modules/safari/presentation/components/jurnal-table'
import { JurnalRoster } from '@/modules/safari/presentation/components/jurnal-roster'
import { JurnalDetailDialog } from '@/modules/safari/presentation/components/jurnal-detail-dialog'
import { ApiError } from '@/lib/api/errors'
import { hariIniWibUtc } from '@/modules/safari/application/jurnal-safari'
import {
  TAB_JURNAL,
  labelTabJurnal,
  parseTabJurnal,
  type TabJurnal,
} from '@/modules/safari/presentation/jurnal-tabs'

export const instant = false


function TabBar({ tab, isDelegasi }: { tab: TabJurnal; isDelegasi: boolean }) {
  return (
    <nav className="flex flex-wrap gap-2 text-sm" aria-label="Bagian jurnal">
      {TAB_JURNAL.map((k) => (
        <Link
          key={k}
          href={`/dashboard/safari/jurnal?tab=${k}`}
          aria-current={k === tab ? 'page' : undefined}
          className={
            k === tab
              ? 'rounded-md bg-primary px-3 py-1 text-primary-foreground'
              : 'rounded-md border px-3 py-1 hover:bg-muted'
          }
        >
          {labelTabJurnal(k, isDelegasi)}
        </Link>
      ))}
    </nav>
  )
}

export default async function SafariJurnalPage({
  searchParams,
}: {
  searchParams: Promise<JurnalFilterInput & JurnalKunciTambahan>
}) {
  const params = await searchParams
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false
  const canDelete = session ? isOwner(session.user.role) : false
  const isDelegasi = session?.user.role === 'DELEGASI_SAFARI_DAERAH'
  const filter = parseFilterJurnal(params)
  const rosterRange = rentangRoster(filter.dari, filter.sampai)
  // ?edit= dan ?jurnal= bersama: form perbaiki yang menang, dialog diabaikan.
  const buka = modeBuka(params)
  // Form perbaiki dan detail jurnal hidup di tab Isi, apa pun ?tab= yang diminta.
  const tab = parseTabJurnal(params.tab, isDelegasi, buka === 'tidak' ? undefined : 'isi')
  // Satu id untuk ?jurnal= (detail) atau ?edit= (form perbaiki); ?edit= didahulukan
  // supaya baris yang dibuka sama dengan yang ditampilkan form.
  const idTunggal = params.edit ?? params.jurnal

  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = {
      userId: session!.user.id,
      role: session!.user.role,
      isPanitiaManager: manager,
      canDelete,
    }
    const [list, belum, delegasiRows, panitiaRows, roster, detail] = await Promise.all([
      listJurnalSafari(filter),
      daftarBelumMengisiPage(actor, hariIniWibUtc()).catch((e: unknown) => {
        if (e instanceof ApiError && e.code === 'FORBIDDEN') return []
        throw e
      }),
      manager && !isDelegasi ? listDelegasiSafariPage({ page: 1, limit: 200 }) : Promise.resolve(null),
      listPanitiaSafariDaerah({ userId: session!.user.id, isPanitiaManager: manager }, { status: 'semua' }),
      rosterJurnalSafari({
        dari: rosterRange.dari,
        sampai: rosterRange.sampai,
        delegasiId: filter.delegasiId,
        panitiaSafariDaerahId: filter.panitiaSafariDaerahId,
      }),
      // Dibaca langsung dengan id, bukan dicari di halaman filter yang tampil:
      // baris yang dibuka bisa saja tidak ada di halaman/page filter saat ini.
      idTunggal
        ? getJurnalDetailSafari(idTunggal).catch((e: unknown) => {
            if (e instanceof ApiError && e.code === 'NOT_FOUND') return null
            throw e
          })
        : Promise.resolve(null),
    ])
    return { list, belum, delegasiRows, panitiaRows, roster, detail }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.list.rows
  const totalHalaman = Math.max(1, Math.ceil(data.list.total / filter.limit))
  // Baris yang diperbaiki dibaca langsung dengan id (lihat idTunggal di atas),
  // bukan dicari di `rows` halaman filter yang sedang tampil.
  const editing = manager && buka === 'ubah' ? data.detail : undefined
  const panitiaById = new Map(data.panitiaRows.map((p) => [p.id, p]))
  const delegasiOptions = (data.delegasiRows?.rows ?? []).map((d) => ({
    id: d.id,
    label: `${d.namaLengkap} — ${d.panitiaSafariDaerahId ? (panitiaById.get(d.panitiaSafariDaerahId)?.kodeIndeks ?? 'tanpa panitia') : 'tanpa panitia'}`,
  }))
  const pilihanPanitia = data.panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` }))
  // Tautan tabel dan Batal membawa filter + tab yang sedang tampil, tanpa
  // ?edit= / ?jurnal= supaya tidak langsung membuka form lagi.
  const paramsTautan = { ...params }
  delete paramsTautan.edit
  delete paramsTautan.jurnal
  const hrefJurnal = (override: Partial<JurnalKunciTambahan> = {}) => {
    const qs = queryStringJurnal(paramsTautan, override)
    return qs ? `/dashboard/safari/jurnal?${qs}` : '/dashboard/safari/jurnal'
  }

  // Navigasi sebelumnya/berikutnya mengikuti urutan daftar yang sedang tampil.
  // Baris yang tidak ada di halaman ini (karena filter atau paginasi) tidak
  // dinavigasi, supaya penghitung tidak menjanjikan baris yang tidak bisa dicapai.
  const urutanDetail = data.detail ? data.list.rows.findIndex((r) => r.id === data.detail!.id) : -1
  const detailSebelumnya = urutanDetail > 0 ? data.list.rows[urutanDetail - 1] : undefined
  const detailBerikutnya =
    urutanDetail >= 0 && urutanDetail < data.list.rows.length - 1
      ? data.list.rows[urutanDetail + 1]
      : undefined

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Jurnal Harian" />
      <TabBar tab={tab} isDelegasi={isDelegasi} />

      {tab === 'isi' ? (
      <section className="max-w-3xl space-y-3">
        {editing ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Perbaiki Jurnal ({new Date(editing.tanggal).toLocaleDateString('id-ID')})</h2>
              <Link href={hrefJurnal()} className="text-sm text-primary-text hover:underline">Batal</Link>
            </div>
            <JurnalForm
              mode="edit"
              initial={editing}
              isDelegasi={false}
            />
          </>
        ) : buka === 'detail' && data.detail ? (
          <JurnalDetailDialog
            row={data.detail}
            canEdit={manager}
            canDelete={canDelete}
            closeHref={hrefJurnal()}
            editHref={hrefJurnal({ edit: data.detail.id })}
            prevHref={detailSebelumnya ? hrefJurnal({ jurnal: detailSebelumnya.id }) : undefined}
            nextHref={detailBerikutnya ? hrefJurnal({ jurnal: detailBerikutnya.id }) : undefined}
            posisi={urutanDetail >= 0 ? urutanDetail + 1 : undefined}
            total={urutanDetail >= 0 ? data.list.rows.length : undefined}
          />
        ) : (
          <>
            <h2 className="font-medium">Tambah Jurnal</h2>
            <JurnalForm
              mode="create"
              isDelegasi={isDelegasi}
              manager={manager}
              delegasiOptions={delegasiOptions}
            />
            <p className="text-sm text-muted-foreground">Jurnal langsung terkirim dan tidak dapat diubah delegasi setelah tersimpan.</p>
          </>
        )}
      </section>
      ) : null}

      {tab === 'senarai' ? (
        <>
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
        <h2 className="font-medium">Isian Jurnal ({data.list.total})</h2>
        <form method="get">
          <FilterBar
            activeCount={[params.dari, params.sampai, params.delegasi, params.panitia].filter(Boolean).length}
            activeFilters={[
              ...(params.dari ? [{ key: 'dari', label: `Dari: ${params.dari}`, removeHref: `/dashboard/safari/jurnal?${new URLSearchParams(Object.entries({ tab, sampai: params.sampai, delegasi: params.delegasi, panitia: params.panitia }).filter(([,v]) => v) as [string,string][]).toString()}` }] : []),
              ...(params.sampai ? [{ key: 'sampai', label: `Sampai: ${params.sampai}`, removeHref: `/dashboard/safari/jurnal?${new URLSearchParams(Object.entries({ tab, dari: params.dari, delegasi: params.delegasi, panitia: params.panitia }).filter(([,v]) => v) as [string,string][]).toString()}` }] : []),
              ...(params.delegasi ? [{ key: 'delegasi', label: `Delegasi: ${delegasiOptions.find((o) => o.id === params.delegasi)?.label ?? params.delegasi}`, removeHref: `/dashboard/safari/jurnal?${new URLSearchParams(Object.entries({ tab, dari: params.dari, sampai: params.sampai, panitia: params.panitia }).filter(([,v]) => v) as [string,string][]).toString()}` }] : []),
              ...(params.panitia ? [{ key: 'panitia', label: `Panitia: ${pilihanPanitia.find((o) => o.id === params.panitia)?.label ?? params.panitia}`, removeHref: `/dashboard/safari/jurnal?${new URLSearchParams(Object.entries({ tab, dari: params.dari, sampai: params.sampai, delegasi: params.delegasi }).filter(([,v]) => v) as [string,string][]).toString()}` }] : []),
            ]}
            resetHref={`/dashboard/safari/jurnal?tab=${tab}`}
            panelClassName="md:grid-cols-2 lg:grid-cols-5"
          >
            <input type="hidden" name="tab" value={tab} />
            <FormField label="Dari tanggal" name="dari">
              <Input id="dari" type="date" name="dari" defaultValue={params.dari ?? ''} />
            </FormField>
            <FormField label="Sampai tanggal" name="sampai">
              <Input id="sampai" type="date" name="sampai" defaultValue={params.sampai ?? ''} />
            </FormField>
            <FormField label="Delegasi" name="delegasi">
              <NativeSelect id="delegasi" name="delegasi" defaultValue={params.delegasi ?? ''}>
                <option value="">Semua delegasi</option>
                {delegasiOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </NativeSelect>
            </FormField>
            <FormField label="Panitia" name="panitia">
              <NativeSelect id="panitia" name="panitia" defaultValue={params.panitia ?? ''}>
                <option value="">Semua panitia</option>
                {pilihanPanitia.map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </NativeSelect>
            </FormField>
            <div className="hidden md:flex md:items-end md:gap-2">
              <Button type="submit" variant="outline" className="md:w-auto">Filter</Button>
              <Link href={`/dashboard/safari/jurnal?tab=${tab}`} className={cn(buttonVariants({ variant: 'ghost' }), 'md:w-auto')}>Reset</Link>
            </div>
          </FilterBar>
        </form>

        {rows.length === 0 ? <EmptyState title="Belum ada jurnal" /> : (
          <JurnalTable
            rows={rows}
            aksi={(row) => (
              <span className="inline-flex items-center gap-2">
                <Link href={hrefJurnal({ jurnal: row.id })} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Lihat</Link>
                {manager && (
                  <Link href={hrefJurnal({ edit: row.id })} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary-text hover:bg-muted">Perbaiki</Link>
                )}
                {canDelete && <JurnalDeleteForm jurnalId={row.id} />}
              </span>
            )}
          />
        )}

        {totalHalaman > 1 && (
          <nav className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Halaman {filter.page} dari {totalHalaman} ({data.list.total} jurnal)
            </span>
            <span className="inline-flex items-center gap-2">
              {filter.page > 1 && (
                <Link
                  href={`/dashboard/safari/jurnal?${queryStringJurnal(params, { page: String(filter.page - 1) })}`}
                  className="rounded-md border px-3 py-1 hover:bg-muted"
                >
                  Sebelumnya
                </Link>
              )}
              {filter.page < totalHalaman && (
                <Link
                  href={`/dashboard/safari/jurnal?${queryStringJurnal(params, { page: String(filter.page + 1) })}`}
                  className="rounded-md border px-3 py-1 hover:bg-muted"
                >
                  Berikutnya
                </Link>
              )}
            </span>
          </nav>
        )}
      </section>
        </>
      ) : null}

      {tab === 'roster' ? (
      <section className="space-y-3">
        <h2 className="font-medium">Roster Pengisian Jurnal</h2>
        <p className="text-sm text-muted-foreground">
          Kolom = tanggal jurnal Ramadan yang sah. Sel &ldquo;Sudah&rdquo; membuka jurnal.
        </p>
        {data.roster.length === 0 ? (
          <EmptyState title="Belum ada delegasi aktif" description="Tidak ada delegasi aktif dalam cakupan Anda." />
        ) : (
          <JurnalRoster rows={data.roster} tanggal={rosterRange.tanggal} />
        )}
      </section>
      ) : null}
    </div>
  )
}
