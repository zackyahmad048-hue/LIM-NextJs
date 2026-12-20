import Link from 'next/link'
import { EmptyState } from '@/components/data/states'
import { FormField } from '@/components/forms/form-field'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { NativeSelect } from '@/components/forms/native-select'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import {
  DELEGASI_PER_HALAMAN,
  getDelegasiUntukEdit,
  listDelegasiSafariPage,
  parseFilterDelegasi,
  queryStringFilterDelegasi,
} from '@/modules/safari/presentation/queries/list-delegasi-safari.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { getUserPanitia } from '@/modules/safari/presentation/queries/get-user-panitia.query'
import { DelegasiAkunForm } from '@/modules/safari/presentation/components/delegasi-akun-form'
import { DelegasiEditForm } from '@/modules/safari/presentation/components/delegasi-edit-form'
import { ResetSandiDelegasiButton } from '@/modules/safari/presentation/components/reset-sandi-delegasi-button'
import { softDeleteDelegasiAction } from '@/modules/safari/presentation/actions/soft-delete-delegasi.action'
import { KELAS_DELEGASI_OPTIONS, labelKategoriDelegasi } from '@/modules/safari/domain/delegasi-safari.schema'
import { statusAkunDelegasi } from '@/modules/safari/domain/delegasi-safari.status'
import type { DelegasiSafariListRow } from '@/modules/safari/domain/delegasi-safari.repository'


const formatTanggal = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
})

function labelPanitia(row: DelegasiSafariListRow): string {
  if (row.panitiaKodeIndeks && row.panitiaNama) return `${row.panitiaKodeIndeks} — ${row.panitiaNama}`
  if (row.panitiaNama) return row.panitiaNama
  return row.panitiaSafariDaerahId ?? '—'
}

function labelJenisPondok(row: DelegasiSafariListRow): string {
  if (!row.jenisPondok) return '—'
  const jenis = row.jenisPondok === 'INDUK' ? 'Induk' : 'Unit'
  const detail = row.jenisPondok === 'INDUK' ? row.himpunanPelajar : row.unitPondok
  return detail ? `${jenis} — ${detail}` : jenis
}

export default async function SafariDelegasiPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const filter = parseFilterDelegasi(params)
  const editId = typeof params.edit === 'string' ? params.edit.trim() || undefined : undefined
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false

  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = { userId: session!.user.id, role: session!.user.role, isPanitiaManager: manager }
    const [list, panitiaRows, userPanitia, editing] = await Promise.all([
      listDelegasiSafariPage(filter),
      listPanitiaSafariDaerah(actor, { status: 'semua' }),
      manager ? Promise.resolve(null) : getUserPanitia(session!.user.id),
      // Baris yang diedit dibaca langsung dengan id, bukan dicari di halaman yang tampil.
      editId ? getDelegasiUntukEdit(actor, editId) : Promise.resolve(null),
    ])
    return { list, panitiaRows, userPanitia, editing }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.list.rows
  const totalHalaman = Math.max(1, Math.ceil(data.list.total / DELEGASI_PER_HALAMAN))
  const mulai = data.list.total === 0 ? 0 : Math.min((filter.page - 1) * DELEGASI_PER_HALAMAN + 1, data.list.total)
  const akhir = Math.min(filter.page * DELEGASI_PER_HALAMAN, data.list.total)

  const opsiPanitia = data.panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` }))
  if (data.userPanitia && !opsiPanitia.some((o) => o.id === data.userPanitia!.id)) {
    const label =
      [data.userPanitia.kodeIndeks, data.userPanitia.nama].filter(Boolean).join(' — ') || data.userPanitia.id
    opsiPanitia.push({ id: data.userPanitia.id, label })
  }
  const opsiPanitiaAktif = data.panitiaRows
    .filter((p) => p.status === 'aktif')
    .map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` }))
  const panitiaLabel = data.userPanitia
    ? [data.userPanitia.kodeIndeks, data.userPanitia.nama].filter(Boolean).join(' — ') || undefined
    : undefined

  const userPanitiaId = data.userPanitia?.id ?? null
  const canManageDelegasi = (d: DelegasiSafariListRow) =>
    manager || (!!userPanitiaId && d.panitiaSafariDaerahId === userPanitiaId)

  const canCreate = manager || !!userPanitiaId
  const editing = data.editing
  const editDitolak = Boolean(editId) && !editing

  // Tautan masuk/keluar form ubah membawa filter + halaman yang sedang tampil.
  const qsDaftar = queryStringFilterDelegasi(filter)
  const tautanDaftar = qsDaftar ? `/dashboard/safari/delegasi?${qsDaftar}` : '/dashboard/safari/delegasi'
  const tautanUbah = (id: string) =>
    `/dashboard/safari/delegasi?${queryStringFilterDelegasi(filter, { edit: id })}`
  const tautanHalaman = (page: number) => {
    const qs = queryStringFilterDelegasi(filter, { page })
    return qs ? `/dashboard/safari/delegasi?${qs}` : '/dashboard/safari/delegasi'
  }

  return (
    <div className="space-y-8">
      <section className="max-w-2xl space-y-3">
        {editDitolak ? (
          <EmptyState
            title="Delegasi tidak ditemukan"
            description="Data ini sudah tidak ada, atau bukan milik panitia Anda."
            action={
              <Link href={tautanDaftar} className={buttonVariants({ variant: 'outline' })}>
                Kembali ke daftar
              </Link>
            }
          />
        ) : editing ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold">Ubah Delegasi: {editing.namaLengkap}</h2>
              <Link href={tautanDaftar} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'shrink-0')}>
                Batal
              </Link>
            </div>
            <DelegasiEditForm editing={editing} opsiPanitia={opsiPanitia} manager={manager} kembali={qsDaftar} />
          </>
        ) : canCreate ? (
          <>
            <h2 className="text-base font-semibold">Tambah Delegasi + Akun Baru</h2>
            <p className="text-sm text-muted-foreground">
              Akun login dan data delegasi dibuat sekaligus. Kata sandi sementara hanya ditampilkan sekali setelah
              disimpan.
            </p>
            <DelegasiAkunForm
              panitiaOptions={manager ? opsiPanitiaAktif : null}
              panitiaLabel={manager ? undefined : panitiaLabel}
            />
          </>
        ) : null}
      </section>

      <section className="space-y-4">
        <h2 className="text-base font-semibold">Akun Delegasi Terdaftar ({data.list.total})</h2>
        <form method="get" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <FormField label="Cari" name="q">
            <Input
              id="q"
              name="q"
              type="search"
              inputMode="search"
              defaultValue={filter.q ?? ''}
              placeholder="Nama, email, atau no HP"
              autoComplete="off"
            />
          </FormField>
          <FormField label="Panitia" name="panitia">
            <NativeSelect id="panitia" name="panitia" defaultValue={filter.panitia ?? ''}>
              <option value="">Semua panitia</option>
              {opsiPanitia.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </NativeSelect>
          </FormField>
          <FormField label="Jenis pondok" name="jenisPondok">
            <NativeSelect id="jenisPondok" name="jenisPondok" defaultValue={filter.jenisPondok ?? ''}>
              <option value="">Semua jenis</option>
              <option value="INDUK">Induk</option>
              <option value="UNIT">Unit</option>
            </NativeSelect>
          </FormField>
          <FormField label="Kelas" name="kelas">
            <NativeSelect id="kelas" name="kelas" defaultValue={filter.kelas ?? ''}>
              <option value="">Semua kelas</option>
              {KELAS_DELEGASI_OPTIONS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </NativeSelect>
          </FormField>
          <FormField label="Status delegasi" name="kategori">
            <NativeSelect id="kategori" name="kategori" defaultValue={filter.kategori ?? ''}>
              <option value="">Semua status delegasi</option>
              <option value="WAJIB">Wajib</option>
              <option value="NORMAL">Non-Wajib</option>
              <option value="QODLO">Qodlo</option>
            </NativeSelect>
          </FormField>
          <FormField label="Status akun" name="status">
            <NativeSelect id="status" name="status" defaultValue={filter.status}>
              <option value="semua">Semua status akun</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </NativeSelect>
          </FormField>
          <div className="flex flex-col gap-2 md:col-span-2 md:flex-row md:items-center lg:col-span-4">
            <Button type="submit" className="w-full md:w-auto">
              Terapkan
            </Button>
            <Link href="/dashboard/safari/delegasi" className={cn(buttonVariants({ variant: 'outline' }), 'w-full md:w-auto')}>
              Reset filter
            </Link>
          </div>
        </form>

        {rows.length === 0 ? (
          <EmptyState title="Belum ada delegasi" description="Belum ada akun delegasi yang cocok dengan filter." />
        ) : (
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[960px] text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="p-3">Nama</th>
                  <th className="p-3">Email akun</th>
                  <th className="p-3">No HP</th>
                  <th className="p-3">Panitia</th>
                  <th className="p-3">Asal daerah</th>
                  <th className="p-3">Jenis pondok</th>
                  <th className="p-3">Kamar</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3">Bagian</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Status akun</th>
                  <th className="p-3">Dibuat pada</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((d) => {
                  const status = statusAkunDelegasi(d)
                  return (
                    <tr key={d.id} className="border-t">
                      <td className="p-3">{d.namaLengkap}</td>
                      <td className="p-3">{d.emailAkun}</td>
                      <td className="p-3">{d.noHp}</td>
                      <td className="p-3">{labelPanitia(d)}</td>
                      <td className="p-3">{d.asalDaerah ?? '—'}</td>
                      <td className="p-3">{labelJenisPondok(d)}</td>
                      <td className="p-3">{d.kamar ?? '—'}</td>
                      <td className="p-3">{d.kelas ?? '—'}</td>
                      <td className="p-3">{d.bagian ?? '—'}</td>
                      <td className="p-3">{labelKategoriDelegasi(d.kategoriDelegasi)}</td>
                      <td className="p-3">
                        <span
                          className={
                            status === 'aktif'
                              ? 'inline-flex rounded-full bg-success/15 px-2.5 py-0.5 text-sm font-medium text-success'
                              : 'inline-flex rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground'
                          }
                        >
                          {status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="whitespace-nowrap p-3">{formatTanggal.format(d.createdAt)}</td>
                      <td className="p-3">
                        {canManageDelegasi(d) ? (
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <Link href={tautanUbah(d.id)} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm text-primary hover:bg-muted">Ubah</Link>
                            <ResetSandiDelegasiButton delegasiId={d.id} />
                            <ConfirmActionForm
                              action={softDeleteDelegasiAction}
                              label="Hapus"
                              confirmMessage="Hapus delegasi ini? Data disembunyikan (soft delete)."
                              buttonClassName="inline-flex min-h-11 items-center rounded-xl border border-transparent bg-transparent px-3 text-sm text-destructive hover:bg-muted disabled:opacity-50"
                              fields={{ id: d.id }}
                            />
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {data.list.total > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-muted-foreground">
              Menampilkan {mulai}–{akhir} dari {data.list.total} akun delegasi
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {filter.page > 1 ? (
                <Link href={tautanHalaman(filter.page - 1)} className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 hover:bg-muted">Sebelumnya</Link>
              ) : (
                <span className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 text-muted-foreground">Sebelumnya</span>
              )}
              <span>Halaman {filter.page} dari {totalHalaman}</span>
              {filter.page < totalHalaman ? (
                <Link href={tautanHalaman(filter.page + 1)} className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 hover:bg-muted">Berikutnya</Link>
              ) : (
                <span className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 text-muted-foreground">Berikutnya</span>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
