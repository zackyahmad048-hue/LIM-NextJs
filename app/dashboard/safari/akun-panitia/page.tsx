import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { listUserPanitia } from '@/modules/safari/presentation/queries/list-user-panitia.query'
import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { linkUserPanitiaAction } from '@/modules/safari/presentation/actions/link-user-panitia.action'
import { unlinkUserPanitiaAction } from '@/modules/safari/presentation/actions/unlink-user-panitia.action'

export const instant = false

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export default async function SafariAkunPanitiaPage() {
  const session = await getSession()
  const canLink = session ? isOwnerOrSekretariat(session.user.role) : false

  if (!canLink) {
    return <EmptyState title="Tidak ada akses" description="Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat mengelola tautan akun panitia." />
  }

  const data = await withModuleGuard('safari', 'read', async () => {
    const actor = { userId: session!.user.id, canLink: true }
    const [links, panitiaRows] = await Promise.all([
      listUserPanitia(actor),
      listPanitiaSafariDaerah({ userId: session!.user.id, isPanitiaManager: true }, { status: 'aktif' }),
    ])
    return { links, panitiaRows }
  })
  if (data === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />

  const panitiaById = new Map(data.panitiaRows.map((p) => [p.id, p]))

  return (
    <div className="space-y-8">
      <PageHeader title="Akun Panitia Safari" description="Tautkan akun berrole PANITIA_SAFARI_DAERAH ke panitia (satu akun satu panitia)" />
      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Tautkan Akun</h2>
        <ActionForm action={linkUserPanitiaAction} submitLabel="Tautkan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="User ID (akun panitia)" name="userId"><input name="userId" required className={inputClass} /></FormField>
            <FormField label="Panitia" name="panitiaSafariDaerahId">
              <select name="panitiaSafariDaerahId" required defaultValue="" className={inputClass}>
                <option value="" disabled>Pilih panitia</option>
                {data.panitiaRows.map((p) => (
                  <option key={p.id} value={p.id}>{p.kodeIndeks} — {p.nama}</option>
                ))}
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Daftar Tautan ({data.links.length})</h2>
        {data.links.length === 0 ? <EmptyState title="Belum ada tautan" /> : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left"><tr><th className="p-3">User ID</th><th className="p-3">Panitia</th><th className="p-3">Dibuat</th><th className="p-3">Aksi</th></tr></thead>
              <tbody>
                {data.links.map((l) => (
                  <tr key={l.id} className="border-t">
                    <td className="p-3 font-mono text-xs">{l.userId}</td>
                    <td className="p-3">{panitiaById.get(l.panitiaSafariDaerahId)?.kodeIndeks ?? l.panitiaSafariDaerahId}</td>
                    <td className="p-3">{new Date(l.createdAt).toLocaleDateString('id-ID')}</td>
                    <td className="p-3">
                      <ConfirmActionForm
                        action={unlinkUserPanitiaAction}
                        label="Lepas"
                        confirmMessage="Lepas tautan akun ini dari panitia?"
                        buttonClassName="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50"
                        fields={{ userId: l.userId }}
                      />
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
