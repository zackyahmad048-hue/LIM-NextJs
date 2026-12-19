import Link from 'next/link'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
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
import { AlamatBerjenjang } from '@/modules/safari/presentation/components/alamat-berjenjang'
import { YaTidakState } from '@/modules/safari/presentation/components/ya-tidak-state'
import { ResetSandiDelegasiButton } from '@/modules/safari/presentation/components/reset-sandi-delegasi-button'
import { updateDelegasiAction } from '@/modules/safari/presentation/actions/update-delegasi.action'
import { softDeleteDelegasiAction } from '@/modules/safari/presentation/actions/soft-delete-delegasi.action'
import { UNIT_PONDOK_OPTIONS } from '@/modules/safari/domain/delegasi-safari.schema'
import { statusAkunDelegasi } from '@/modules/safari/domain/delegasi-safari.status'
import type { DelegasiSafariListRow } from '@/modules/safari/domain/delegasi-safari.repository'


const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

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
              <Link href={tautanDaftar} className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted">
                Kembali ke daftar
              </Link>
            }
          />
        ) : editing ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Ubah Delegasi: {editing.namaLengkap}</h2>
              <Link href={tautanDaftar} className="text-sm text-primary hover:underline">Batal</Link>
            </div>
            <ActionForm action={updateDelegasiAction} submitLabel="Simpan Perubahan">
              <input type="hidden" name="id" value={editing.id} />
              {/* Setelah simpan, kembali ke daftar dengan filter + halaman yang sama. */}
              <input type="hidden" name="kembali" value={qsDaftar} />
              <p className="mb-4 text-xs text-muted-foreground">{LEGEND_WAJIB}</p>
              <FormSection title="Data delegasi" help="Identitas, pondok, dan tempat dakwah delegasi.">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Nama lengkap" name="namaLengkap" required><input name="namaLengkap" required defaultValue={editing.namaLengkap} className={inputClass} /></FormField>
                <FormField label="No HP" name="noHp" required><input name="noHp" required defaultValue={editing.noHp} className={inputClass} /></FormField>
                <FormField label="Asal daerah (kota/kabupaten)" name="asalDaerah" required><input name="asalDaerah" required defaultValue={editing.asalDaerah ?? ''} className={inputClass} /></FormField>
                <FormField label="Asal pondok" name="asalPondok"><input name="asalPondok" defaultValue={editing.asalPondok ?? ''} className={inputClass} /></FormField>
                {manager && (
                  <FormField label="Panitia" name="panitiaSafariDaerahId">
                    <select name="panitiaSafariDaerahId" defaultValue={editing.panitiaSafariDaerahId ?? ''} className={inputClass}>
                      <option value="">Tetap</option>
                      {opsiPanitia.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                    </select>
                  </FormField>
                )}
                <FormField label="Jenis pondok" name="jenisPondok" required>
                  <select name="jenisPondok" required defaultValue={editing.jenisPondok ?? ''} className={inputClass}>
                    <option value="">Pilih</option>
                    <option value="INDUK">Induk</option>
                    <option value="UNIT">Unit</option>
                  </select>
                </FormField>
                <FormField label="Himpunan pelajar (wajib diisi jika pondok induk)" name="himpunanPelajar">
                  <input name="himpunanPelajar" defaultValue={editing.himpunanPelajar ?? ''} className={inputClass} />
                </FormField>
                <FormField label="Unit pondok (wajib diisi jika pondok unit)" name="unitPondok">
                  <select name="unitPondok" defaultValue={editing.unitPondok ?? ''} className={inputClass}>
                    <option value="">Pilih unit pondok</option>
                    {UNIT_PONDOK_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </FormField>
                <FormField label="Kategori" name="kategoriDelegasi">
                  <select name="kategoriDelegasi" defaultValue={editing.kategoriDelegasi ?? ''} className={inputClass}>
                    <option value="">Pilih kategori</option>
                    <option value="WAJIB">Wajib</option>
                    <option value="NORMAL">Normal</option>
                    <option value="QODLO">Qodlo</option>
                  </select>
                </FormField>
                <YaTidakState
                  name="sertifikasiAlQuran"
                  label="Sertifikasi Al-Quran"
                  defaultValue={editing.sertifikasiAlQuran}
                />
                <FormField label="Kamar" name="kamar" required><input name="kamar" required defaultValue={editing.kamar ?? ''} className={inputClass} placeholder="Contoh: A12" /></FormField>
                <FormField label="Titik mukim" name="titikMukim" required><input name="titikMukim" required defaultValue={editing.titikMukim ?? ''} className={inputClass} /></FormField>
                <FormField label="Titik dakwah" name="titikDakwah" required><input name="titikDakwah" required defaultValue={editing.titikDakwah ?? ''} className={inputClass} /></FormField>
                <FormField label="Nama mediator" name="namaMediator" required><input name="namaMediator" required defaultValue={editing.namaMediator ?? ''} className={inputClass} /></FormField>
                <FormField label="Dusun" name="dusun" required><input name="dusun" required defaultValue={editing.dusun ?? ''} className={inputClass} /></FormField>
                <FormField label="RT/RW" name="rtRw" required><input name="rtRw" required defaultValue={editing.rtRw ?? ''} className={inputClass} placeholder="Contoh: RT 02 / RW 05" /></FormField>
                <AlamatBerjenjang
                  defaultKabupatenKota={editing.kabupatenKota ?? ''}
                  defaultKecamatan={editing.kecamatan ?? ''}
                  defaultDesaKelurahan={editing.desa ?? ''}
                />
              </div>
              </FormSection>
            </ActionForm>
          </>
        ) : canCreate ? (
          <>
            <h2 className="font-medium">Tambah Delegasi + Akun Baru</h2>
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
        <h2 className="font-medium">Akun Delegasi Terdaftar ({data.list.total})</h2>
        <form method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-sm">
            <span className="block">Cari</span>
            <input
              name="q"
              type="search"
              defaultValue={filter.q ?? ''}
              placeholder="Nama, email, atau no HP"
              className={inputClass}
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">Panitia</span>
            <select name="panitia" defaultValue={filter.panitia ?? ''} className={inputClass}>
              <option value="">Semua panitia</option>
              {opsiPanitia.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">Jenis pondok</span>
            <select name="jenisPondok" defaultValue={filter.jenisPondok ?? ''} className={inputClass}>
              <option value="">Semua jenis</option>
              <option value="INDUK">Induk</option>
              <option value="UNIT">Unit</option>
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
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-4">
            <button type="submit" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">
              Terapkan
            </button>
            <Link href="/dashboard/safari/delegasi" className="rounded-md border px-3 py-2 text-sm hover:bg-muted">
              Reset filter
            </Link>
          </div>
        </form>

        {rows.length === 0 ? (
          <EmptyState title="Belum ada delegasi" description="Belum ada akun delegasi yang cocok dengan filter." />
        ) : (
          <div className="overflow-x-auto rounded-lg border">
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
                      <td className="p-3">
                        <span
                          className={
                            status === 'aktif'
                              ? 'rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success'
                              : 'rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground'
                          }
                        >
                          {status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="whitespace-nowrap p-3">{formatTanggal.format(d.createdAt)}</td>
                      <td className="p-3">
                        {canManageDelegasi(d) ? (
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <Link href={tautanUbah(d.id)} className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</Link>
                            <ResetSandiDelegasiButton delegasiId={d.id} />
                            <ConfirmActionForm
                              action={softDeleteDelegasiAction}
                              label="Hapus"
                              confirmMessage="Hapus delegasi ini? Data disembunyikan (soft delete)."
                              buttonClassName="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50"
                              fields={{ id: d.id }}
                            />
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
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
            <div className="flex items-center gap-2">
              {filter.page > 1 ? (
                <Link href={tautanHalaman(filter.page - 1)} className="rounded-md border px-2 py-1 hover:bg-muted">Sebelumnya</Link>
              ) : (
                <span className="rounded-md border px-2 py-1 text-muted-foreground">Sebelumnya</span>
              )}
              <span>Halaman {filter.page} dari {totalHalaman}</span>
              {filter.page < totalHalaman ? (
                <Link href={tautanHalaman(filter.page + 1)} className="rounded-md border px-2 py-1 hover:bg-muted">Berikutnya</Link>
              ) : (
                <span className="rounded-md border px-2 py-1 text-muted-foreground">Berikutnya</span>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
