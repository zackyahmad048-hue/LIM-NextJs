import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { listDelegasiSafariPage } from '@/modules/safari/presentation/queries/list-delegasi-safari.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { getUserPanitia } from '@/modules/safari/presentation/queries/get-user-panitia.query'
import { listKandidatUserDelegasiPage } from '@/modules/safari/presentation/queries/list-kandidat-user-delegasi.query'
import { DelegasiAkunForm } from '@/modules/safari/presentation/components/delegasi-akun-form'
import { AlamatBerjenjang } from '@/modules/safari/presentation/components/alamat-berjenjang'
import { ResetSandiDelegasiButton } from '@/modules/safari/presentation/components/reset-sandi-delegasi-button'
import { createDelegasiAction } from '@/modules/safari/presentation/actions/create-delegasi.action'
import { updateDelegasiAction } from '@/modules/safari/presentation/actions/update-delegasi.action'
import { softDeleteDelegasiAction } from '@/modules/safari/presentation/actions/soft-delete-delegasi.action'
import { UNIT_PONDOK_OPTIONS } from '@/modules/safari/domain/delegasi-safari.schema'

export const instant = false

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export default async function SafariDelegasiPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>
}) {
  const params = await searchParams
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false

  const data = await withModuleGuard('safari', 'read', async () => {
    const [list, panitiaRows, userPanitia, kandidatUser] = await Promise.all([
      listDelegasiSafariPage({ page: 1, limit: 100 }),
      manager
        ? listPanitiaSafariDaerah({ userId: session!.user.id, isPanitiaManager: true }, { status: 'aktif' })
        : Promise.resolve([]),
      !manager ? getUserPanitia(session!.user.id) : Promise.resolve(null),
      manager ? listKandidatUserDelegasiPage() : Promise.resolve([]),
    ])
    return { list, panitiaRows, userPanitia, kandidatUser }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.list.rows
  const panitiaOptions = data.panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` }))
  const kandidatOptions = data.kandidatUser.map((u) => ({ id: u.id, label: `${u.name ?? u.email} (${u.email})` }))
  const userPanitiaId = data.userPanitia?.id ?? null
  // Kode committees milik aktor ikut dipetakan supaya kolom tabel tidak menampilkan id mentah.
  const kodePanitia = new Map(data.panitiaRows.map((p) => [p.id, p.kodeIndeks]))
  if (data.userPanitia?.kodeIndeks) kodePanitia.set(data.userPanitia.id, data.userPanitia.kodeIndeks)

  const canManageDelegasi = (d: typeof rows[number]) =>
    manager || (!!userPanitiaId && d.panitiaSafariDaerahId === userPanitiaId)

  const canCreate = manager || !!userPanitiaId
  const editing = params.edit ? rows.find((r) => r.id === params.edit && canManageDelegasi(r)) : undefined
  const editDitolak = Boolean(params.edit) && !editing

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Delegasi" />
      <section className="max-w-2xl space-y-3">
        {editDitolak ? (
          <EmptyState title="Tidak ada akses" description="Delegasi tidak ditemukan atau bukan milik panitia Anda." />
        ) : editing ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Ubah Delegasi: {editing.namaLengkap}</h2>
              <Link href="/dashboard/safari/delegasi" className="text-sm text-primary hover:underline">Batal</Link>
            </div>
            <ActionForm action={updateDelegasiAction} submitLabel="Simpan Perubahan">
              <input type="hidden" name="id" value={editing.id} />
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Nama lengkap" name="namaLengkap"><input name="namaLengkap" required defaultValue={editing.namaLengkap} className={inputClass} /></FormField>
                <FormField label="No HP" name="noHp"><input name="noHp" required defaultValue={editing.noHp} className={inputClass} /></FormField>
                <FormField label="Asal daerah (Kota/Kabupaten)" name="asalDaerah"><input name="asalDaerah" required defaultValue={editing.asalDaerah ?? ''} className={inputClass} /></FormField>
                <FormField label="Asal pondok" name="asalPondok"><input name="asalPondok" defaultValue={editing.asalPondok ?? ''} className={inputClass} /></FormField>
                {manager && (
                  <FormField label="Panitia" name="panitiaSafariDaerahId">
                    <select name="panitiaSafariDaerahId" defaultValue={editing.panitiaSafariDaerahId ?? ''} className={inputClass}>
                      <option value="">Tetap</option>
                      {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                    </select>
                  </FormField>
                )}
                <FormField label="Jenis pondok" name="jenisPondok">
                  <select name="jenisPondok" required defaultValue={editing.jenisPondok ?? ''} className={inputClass}>
                    <option value="">Pilih</option>
                    <option value="INDUK">Induk</option>
                    <option value="UNIT">Unit</option>
                  </select>
                </FormField>
                <FormField label="Himpunan pelajar (wajib bila induk)" name="himpunanPelajar">
                  <input name="himpunanPelajar" defaultValue={editing.himpunanPelajar ?? ''} className={inputClass} />
                </FormField>
                <FormField label="Unit pondok (wajib bila unit)" name="unitPondok">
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
                <FormField label="Sertifikasi Al-Quran" name="sertifikasiAlQuran">
                  <input type="hidden" name="sertifikasiAlQuran" value="false" />
                  <input name="sertifikasiAlQuran" type="checkbox" value="true" defaultChecked={editing.sertifikasiAlQuran} className="w-4 h-4" />
                </FormField>
                <FormField label="Kamar" name="kamar"><input name="kamar" required defaultValue={editing.kamar ?? ''} className={inputClass} placeholder="Contoh: A12" /></FormField>
                <FormField label="Titik mukim" name="titikMukim"><input name="titikMukim" required defaultValue={editing.titikMukim ?? ''} className={inputClass} /></FormField>
                <FormField label="Titik dakwah" name="titikDakwah"><input name="titikDakwah" required defaultValue={editing.titikDakwah ?? ''} className={inputClass} /></FormField>
                <FormField label="Nama mediator" name="namaMediator"><input name="namaMediator" required defaultValue={editing.namaMediator ?? ''} className={inputClass} /></FormField>
                <FormField label="Dusun" name="dusun"><input name="dusun" required defaultValue={editing.dusun ?? ''} className={inputClass} /></FormField>
                <FormField label="RT/RW" name="rtRw"><input name="rtRw" required defaultValue={editing.rtRw ?? ''} className={inputClass} placeholder="Contoh: RT 02 / RW 05" /></FormField>
                <AlamatBerjenjang
                  defaultKabupatenKota={editing.kabupatenKota ?? ''}
                  defaultKecamatan={editing.kecamatan ?? ''}
                  defaultDesaKelurahan={editing.desa ?? ''}
                />
              </div>
            </ActionForm>
          </>
        ) : canCreate ? (
          <>
            <h2 className="font-medium">Tambah Delegasi + Akun Baru</h2>
            <p className="text-sm text-muted-foreground">
              Akun login dibuat sekaligus dengan data delegasi. Kata sandi sementara hanya ditampilkan sekali setelah
              disimpan.
            </p>
            <DelegasiAkunForm
              panitiaOptions={manager ? panitiaOptions : null}
              panitiaLabel={data.userPanitia?.kodeIndeks ?? undefined}
            />
            {manager && (
              <>
                <h2 className="pt-6 font-medium">Tambah Delegasi (pakai akun yang sudah ada)</h2>
                <ActionForm action={createDelegasiAction} submitLabel="Simpan Delegasi">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Titik mukim" name="titikMukim"><input name="titikMukim" required className={inputClass} /></FormField>
                    <FormField label="Titik dakwah" name="titikDakwah"><input name="titikDakwah" required className={inputClass} /></FormField>
                    <FormField label="User (role delegasi, belum terdaftar)" name="userId">
                      <select name="userId" required defaultValue="" className={inputClass}>
                        <option value="" disabled>Pilih akun</option>
                        {kandidatOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                      </select>
                    </FormField>
                    <FormField label="Nama lengkap" name="namaLengkap"><input name="namaLengkap" required className={inputClass} /></FormField>
                    <FormField label="No HP" name="noHp"><input name="noHp" required className={inputClass} /></FormField>
                    <FormField label="Asal daerah (Kota/Kabupaten)" name="asalDaerah"><input name="asalDaerah" required className={inputClass} /></FormField>
                    <FormField label="Asal pondok" name="asalPondok"><input name="asalPondok" className={inputClass} /></FormField>
                    <FormField label="Panitia" name="panitiaSafariDaerahId">
                      <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
                        <option value="" disabled>Pilih panitia</option>
                        {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                      </select>
                    </FormField>
                    <FormField label="Jenis pondok" name="jenisPondok">
                      <select name="jenisPondok" required defaultValue="" className={inputClass}>
                        <option value="">Pilih</option>
                        <option value="INDUK">Induk</option>
                        <option value="UNIT">Unit</option>
                      </select>
                    </FormField>
                    <FormField label="Himpunan pelajar (wajib bila induk)" name="himpunanPelajar">
                      <input name="himpunanPelajar" className={inputClass} />
                    </FormField>
                    <FormField label="Unit pondok (wajib bila unit)" name="unitPondok">
                      <select name="unitPondok" defaultValue="" className={inputClass}>
                        <option value="">Pilih unit pondok</option>
                        {UNIT_PONDOK_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </FormField>
                    <FormField label="Kamar" name="kamar"><input name="kamar" required className={inputClass} placeholder="Contoh: A12" /></FormField>
                    <FormField label="Nama mediator" name="namaMediator"><input name="namaMediator" required className={inputClass} /></FormField>
                    <FormField label="Dusun" name="dusun"><input name="dusun" required className={inputClass} /></FormField>
                    <FormField label="RT/RW" name="rtRw"><input name="rtRw" required className={inputClass} placeholder="Contoh: RT 02 / RW 05" /></FormField>
                    <FormField label="Kategori" name="kategoriDelegasi">
                      <select name="kategoriDelegasi" className={inputClass}>
                        <option value="">Pilih kategori</option>
                        <option value="WAJIB">Wajib</option>
                        <option value="NORMAL">Normal</option>
                        <option value="QODLO">Qodlo</option>
                      </select>
                    </FormField>
                    <FormField label="Sertifikasi Al-Quran" name="sertifikasiAlQuran">
                      <input type="hidden" name="sertifikasiAlQuran" value="false" />
                      <input name="sertifikasiAlQuran" type="checkbox" value="true" className="w-4 h-4" />
                    </FormField>
                    <AlamatBerjenjang />
                  </div>
                </ActionForm>
              </>
            )}
          </>
        ) : null}
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Delegasi ({data.list.total})</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada delegasi" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">Panitia</th><th className="p-3">Titik Mukim</th><th className="p-3">Titik Dakwah</th><th className="p-3">Status</th><th className="p-3">Aksi</th></tr></thead>
              <tbody>
                {rows.map((d) => (
                  <tr key={d.id} className="border-t">
                    <td className="p-3">{d.namaLengkap}</td>
                    <td className="p-3">{d.panitiaSafariDaerahId ? (kodePanitia.get(d.panitiaSafariDaerahId) ?? d.panitiaSafariDaerahId) : '—'}</td>
                    <td className="p-3">{d.titikMukim ?? '—'}</td>
                    <td className="p-3">{d.titikDakwah ?? '—'}</td>
                    <td className="p-3">{d.status}</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-2">
                        {canManageDelegasi(d) && (
                          <Link href={`/dashboard/safari/delegasi?edit=${d.id}`} className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</Link>
                        )}
                        {canManageDelegasi(d) && (
                          <ConfirmActionForm
                            action={softDeleteDelegasiAction}
                            label="Hapus"
                            confirmMessage="Hapus delegasi ini? Data disembunyikan (soft delete)."
                            buttonClassName="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50"
                            fields={{ id: d.id }}
                          />
                        )}
                        {canManageDelegasi(d) && <ResetSandiDelegasiButton delegasiId={d.id} />}
                        {!canManageDelegasi(d) && <span className="text-xs text-muted-foreground">—</span>}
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
