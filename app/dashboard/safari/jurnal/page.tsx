import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isPanitiaManager, isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { listJurnalSafari } from '@/modules/safari/presentation/queries/list-jurnal-safari.query'
import { daftarBelumMengisiPage } from '@/modules/safari/presentation/queries/daftar-belum-mengisi.query'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import { fixJurnalAction } from '@/modules/safari/presentation/actions/fix-jurnal.action'
import { JurnalDeleteForm } from '@/modules/safari/presentation/components/jurnal-delete-form'
import { ApiError } from '@/lib/api/errors'

export const instant = false

const BOOLEAN_FIELDS: Array<[string, string]> = [
  ['kultumDilaksanakan', 'Kultum dilaksanakan'],
  ['muasyarohDilaksanakan', 'Muasyaroh dilaksanakan'],
  ['imamSubuh', 'Imam Subuh'],
  ['imamDzuhur', 'Imam Dzuhur'],
  ['imamAshar', 'Imam Ashar'],
  ['imamMaghrib', 'Imam Maghrib'],
  ['imamIsya', 'Imam Isya'],
  ['imamTarawihDilaksanakan', 'Imam Tarawih'],
  ['mengajarTpqDilaksanakan', 'Mengajar TPQ'],
  ['ngajiKupingDilaksanakan', 'Ngaji kuping'],
  ['kuliahSubuhDilaksanakan', 'Kuliah subuh'],
  ['ziarahMakamDilaksanakan', 'Ziarah makam'],
  ['baktiSosialDilaksanakan', 'Bakti sosial'],
  ['adaKendala', 'Ada kendala'],
]

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'
const checkClass = 'w-4 h-4'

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
    const [list, belum] = await Promise.all([
      listJurnalSafari({ page: 1, limit: 50 }),
      daftarBelumMengisiPage(actor, new Date()).catch((e: unknown) => {
        if (e instanceof ApiError && e.code === 'FORBIDDEN') return []
        throw e
      }),
    ])
    return { list, belum }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const rows = data.list.rows
  const editing = manager && params.edit ? rows.find((r) => r.id === params.edit) : undefined
  const boolVal = (name: string, fallback = false) =>
    editing ? Boolean((editing as unknown as Record<string, unknown>)[name]) : fallback
  const textVal = (name: string) =>
    editing ? String((editing as unknown as Record<string, unknown>)[name] ?? '') : ''

  return (
    <div className="space-y-8">
      <PageHeader title="Safari Ramadan: Jurnal Harian" />

      {editing ? (
        <section className="max-w-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">Perbaiki Jurnal ({new Date(editing.tanggal).toLocaleDateString('id-ID')})</h2>
            <Link href="/dashboard/safari/jurnal" className="text-sm text-primary hover:underline">Batal</Link>
          </div>
          <ActionForm action={fixJurnalAction} submitLabel="Simpan Perbaikan">
            <input type="hidden" name="id" value={editing.id} />
            <div className="grid gap-4 sm:grid-cols-2">
              {BOOLEAN_FIELDS.map(([name, label]) => (
                <label key={name} className="flex items-center gap-2 text-sm">
                  <input name={name} type="checkbox" defaultChecked={boolVal(name)} className={checkClass} /> {label}
                </label>
              ))}
              <FormField label="Isi kultum" name="kultumIsi"><input name="kultumIsi" defaultValue={textVal('kultumIsi')} className={inputClass} /></FormField>
              <FormField label="Kendala (bila ada)" name="kendalaCatatan"><input name="kendalaCatatan" defaultValue={textVal('kendalaCatatan')} className={inputClass} /></FormField>
              <div className="sm:col-span-2">
                <FormField label="Catatan umum (kosongkan untuk menghapus)" name="catatanUmum"><textarea name="catatanUmum" defaultValue={textVal('catatanUmum')} rows={2} className={inputClass} /></FormField>
              </div>
            </div>
          </ActionForm>
        </section>
      ) : (
        <section className="max-w-2xl space-y-3">
          <h2 className="font-medium">Tambah Jurnal</h2>
          <ActionForm action={createJurnalAction} submitLabel="Kirim Jurnal">
            <div className="grid gap-4 sm:grid-cols-2">
              {!isDelegasi && (
                <FormField label="Delegasi ID" name="delegasiId"><input name="delegasiId" required className={inputClass} /></FormField>
              )}
              <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className={inputClass} /></FormField>
              {BOOLEAN_FIELDS.map(([name, label]) => (
                <label key={name} className="flex items-center gap-2 text-sm">
                  <input name={name} type="checkbox" className={checkClass} /> {label}
                </label>
              ))}
              <FormField label="Isi kultum" name="kultumIsi"><input name="kultumIsi" className={inputClass} /></FormField>
              <FormField label="Kendala (bila ada)" name="kendalaCatatan"><input name="kendalaCatatan" className={inputClass} /></FormField>
              <div className="sm:col-span-2">
                <FormField label="Catatan umum (ops.)" name="catatanUmum"><textarea name="catatanUmum" rows={2} className={inputClass} /></FormField>
              </div>
            </div>
          </ActionForm>
          <p className="text-xs text-muted-foreground">Jurnal langsung terkirim dan tidak dapat diubah delegasi setelah tersimpan.</p>
        </section>
      )}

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
