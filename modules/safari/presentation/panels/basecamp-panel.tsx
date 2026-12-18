import Link from 'next/link'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { listAllBasecampPublic } from '@/modules/safari/application/safari-operations'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { getUserPanitia } from '@/modules/safari/presentation/queries/get-user-panitia.query'
import { createBasecampAction } from '@/modules/safari/presentation/actions/create-basecamp.action'
import { updateBasecampAction } from '@/modules/safari/presentation/actions/update-basecamp.action'
import { softDeleteBasecampAction } from '@/modules/safari/presentation/actions/soft-delete-basecamp.action'


const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export default async function SafariBasecampPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  // Dipanggil dari hub bertab, jadi searchParams bentuk luas; key yang dipakai disaring di sini.
  const semua = await searchParams
  const params = { edit: typeof semua.edit === 'string' ? semua.edit : undefined }
  const session = await getSession()
  const manager = session ? isPanitiaManager(session.user.role) : false

  const data = await withModuleGuard('safari', 'read', async () => {
    const [allRows, panitiaRows, userPanitia] = await Promise.all([
      listAllBasecampPublic(),
      manager
        ? listPanitiaSafariDaerah({ userId: session!.user.id, isPanitiaManager: true }, { status: 'semua' })
        : Promise.resolve([]),
      !manager ? getUserPanitia(session!.user.id) : Promise.resolve(null),
    ])
    return { rows: allRows.filter((b) => !b.deletedAt), panitiaRows, userPanitia }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.rows
  const panitiaOptions = data.panitiaRows.map((p) => ({ id: p.id, label: `${p.kodeIndeks} — ${p.nama}` }))
  const userPanitiaId = data.userPanitia?.id ?? null
  // Kode committees milik aktor ikut dipetakan supaya kolom tabel tidak menampilkan id mentah.
  const kodePanitia = new Map(data.panitiaRows.map((p) => [p.id, p.kodeIndeks]))
  if (data.userPanitia?.kodeIndeks) kodePanitia.set(data.userPanitia.id, data.userPanitia.kodeIndeks)

  const canManageBasecamp = (b: typeof rows[number]) =>
    manager || (!!userPanitiaId && b.panitiaSafariDaerahId === userPanitiaId)

  const canCreate = manager || !!userPanitiaId
  const editing = params.edit ? rows.find((b) => b.id === params.edit && canManageBasecamp(b)) : undefined
  const editDitolak = Boolean(params.edit) && !editing

  const fields = (initial?: typeof rows[number]) => (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField label="Nama" name="nama"><input name="nama" required defaultValue={initial?.nama ?? ''} className={inputClass} /></FormField>
      <FormField label="Alamat" name="alamat"><input name="alamat" required defaultValue={initial?.alamat ?? ''} className={inputClass} /></FormField>
      <FormField label="Provinsi" name="provinsi"><input name="provinsi" required defaultValue={initial?.provinsi ?? ''} className={inputClass} /></FormField>
      <FormField label="Kabupaten" name="kabupaten"><input name="kabupaten" required defaultValue={initial?.kabupaten ?? ''} className={inputClass} /></FormField>
      <FormField label="Kecamatan" name="kecamatan"><input name="kecamatan" required defaultValue={initial?.kecamatan ?? ''} className={inputClass} /></FormField>
      <FormField label="Dusun (ops.)" name="dusun"><input name="dusun" defaultValue={initial?.dusun ?? ''} className={inputClass} /></FormField>
      <FormField label="Kapasitas (ops.)" name="kapasitas"><input name="kapasitas" type="number" min={1} max={4} defaultValue={initial?.kapasitas ?? ''} className={inputClass} /></FormField>
      <FormField label="Penanggung Jawab (ops.)" name="penanggungJawab"><input name="penanggungJawab" defaultValue={initial?.penanggungJawab ?? ''} className={inputClass} /></FormField>
      <FormField label="No HP (ops.)" name="noHp"><input name="noHp" defaultValue={initial?.noHp ?? ''} className={inputClass} /></FormField>
      <FormField label="Status" name="status">
        <select name="status" defaultValue={initial?.status ?? 'AKTIF'} className={inputClass}>
          <option value="AKTIF">Aktif</option>
          <option value="TIDAK_AKTIF">Tidak Aktif</option>
          <option value="DISELESAI">Diselesaikan</option>
        </select>
      </FormField>
      {manager && (
        <FormField label="Panitia" name="panitiaSafariDaerahId">
          <select name="panitiaSafariDaerahId" required={!initial} defaultValue={initial?.panitiaSafariDaerahId ?? ''} className={inputClass}>
            <option value="" disabled>Pilih panitia</option>
            {panitiaOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </FormField>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      <section className="max-w-2xl space-y-3">
        {editDitolak ? (
          <EmptyState title="Tidak ada akses" description="Basecamp tidak ditemukan atau bukan milik panitia Anda." />
        ) : editing ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Ubah Basecamp: {editing.nama}</h2>
              <Link href="/dashboard/safari/delegasi?tab=basecamp" className="text-sm text-primary hover:underline">Batal</Link>
            </div>
            <ActionForm action={updateBasecampAction} submitLabel="Simpan Perubahan">
              <input type="hidden" name="id" value={editing.id} />
              {fields(editing)}
            </ActionForm>
          </>
        ) : canCreate ? (
          <>
            <h2 className="font-medium">Tambah Basecamp</h2>
            <ActionForm action={createBasecampAction} submitLabel="Simpan Basecamp">
              {fields()}
            </ActionForm>
          </>
        ) : null}
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Basecamp</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada basecamp" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">Nama</th><th className="p-3">Panitia</th><th className="p-3">Wilayah</th><th className="p-3">Kapasitas</th><th className="p-3">Penanggung Jawab</th><th className="p-3">Status</th><th className="p-3">Aksi</th></tr></thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="p-3">{b.nama}</td>
                    <td className="p-3">{b.panitiaSafariDaerahId ? (kodePanitia.get(b.panitiaSafariDaerahId) ?? b.panitiaSafariDaerahId) : '(legacy)'}</td>
                    <td className="p-3">{b.kabupaten}, {b.provinsi}</td>
                    <td className="p-3">{b.kapasitas} orang</td>
                    <td className="p-3">{b.penanggungJawab ?? '-'}</td>
                    <td className="p-3">{b.status}</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-2">
                        {canManageBasecamp(b) && (
                          <Link href={`/dashboard/safari/delegasi?tab=basecamp&edit=${b.id}`} className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</Link>
                        )}
                        {canManageBasecamp(b) && (
                          <ConfirmActionForm
                            action={softDeleteBasecampAction}
                            label="Hapus"
                            confirmMessage="Hapus basecamp ini? Data disembunyikan (soft delete)."
                            buttonClassName="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50"
                            fields={{ id: b.id }}
                          />
                        )}
                        {!canManageBasecamp(b) && <span className="text-xs text-muted-foreground">—</span>}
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
