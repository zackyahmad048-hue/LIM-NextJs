import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { createUnitAction } from '@/modules/kepengurusan/presentation/actions/create-unit.action'
import { updateUnitAction } from '@/modules/kepengurusan/presentation/actions/update-unit.action'
import { deleteUnitAction } from '@/modules/kepengurusan/presentation/actions/delete-unit.action'
import { listUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'

export const instant = false

const repo = new PrismaUnitRepository()

export default async function UnitPage() {
  const rows = await withModuleGuard('kepengurusan', 'read', () => listUnit(repo))
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul kepengurusan." />

  return (
    <div className="space-y-8">
      <PageHeader title="Unit Organisasi" />

      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Unit</h2>
        <ActionForm action={createUnitAction} submitLabel="Buat Unit">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nama Unit" name="namaUnit">
              <input name="namaUnit" required maxLength={150} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Kode Level" name="levelCode">
              <input name="levelCode" required maxLength={50} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Tingkat" name="tingkat">
              <select name="tingkat" required defaultValue="" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="" disabled>Pilih tingkat</option>
                <option value="PP">PP — Pusat</option>
                <option value="PW">PW — Wilayah</option>
                <option value="PC">PC — Cabang</option>
              </select>
            </FormField>
            <FormField label="Wilayah" name="wilayah">
              <input name="wilayah" maxLength={100} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Deskripsi" name="deskripsi">
              <textarea name="deskripsi" rows={2} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Induk Unit (ops.)" name="parentId">
              <input name="parentId" className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Unit ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada unit" />
        ) : (
          <div className="rounded-lg border divide-y text-sm">
            {rows.map((u) => (
              <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="font-medium">{u.namaUnit}</p>
                  <p className="text-xs text-muted-foreground">kode: {u.levelCode} · tingkat: {u.tingkat ?? '—'} · {u.wilayah ?? '—'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <form action={async (fd) => { await updateUnitAction(fd) }} className="inline">
                    <input name="id" value={u.id} hidden />
                    <input name="namaUnit" value={u.namaUnit} hidden />
                    <input name="levelCode" value={u.levelCode} hidden />
                    <input name="wilayah" value={u.wilayah ?? ''} hidden />
                    <input name="deskripsi" value={u.deskripsi ?? ''} hidden />
                    <input name="parentId" value={u.parentId ?? ''} hidden />
                    <button type="submit" className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</button>
                  </form>
                  <form action={async (fd) => { await deleteUnitAction(fd) }} className="inline" onSubmit={(e) => { if (!confirm('Hapus unit ini?')) e.preventDefault() }}>
                    <input name="id" value={u.id} hidden />
                    <button type="submit" className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-destructive hover:bg-muted">Hapus</button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
