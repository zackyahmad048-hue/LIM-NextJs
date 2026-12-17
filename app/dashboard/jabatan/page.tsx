import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { createJabatanAction } from '@/modules/kepengurusan/presentation/actions/create-jabatan.action'
import { updateJabatanAction } from '@/modules/kepengurusan/presentation/actions/update-jabatan.action'
import { deleteJabatanAction } from '@/modules/kepengurusan/presentation/actions/delete-jabatan.action'
import { listJabatan } from '@/modules/kepengurusan/application/jabatan'
import { labelUnit, listUnitOptions } from '@/modules/kepengurusan/application/unit'
import { PrismaJabatanRepository } from '@/modules/kepengurusan/infrastructure/prisma-jabatan.repository'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'

export const instant = false

const repo = new PrismaJabatanRepository()
const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

export default async function JabatanPage() {
  const hasil = await withModuleGuard('kepengurusan', 'read', async () => ({
    jabatan: await listJabatan(repo),
    unit: await listUnitOptions(new PrismaUnitRepository()),
  }))
  if (!hasil) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul kepengurusan." />

  const rows = hasil.jabatan
  const units = hasil.unit

  return (
    <div className="space-y-8">
      <PageHeader title="Jabatan" />

      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Jabatan</h2>
        <ActionForm action={createJabatanAction} submitLabel="Buat Jabatan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Unit" name="unitId">
              <select name="unitId" required defaultValue="" className={inputClass}>
                <option value="">— Pilih unit —</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>{u.label}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Bidang (ops.)" name="bidangId">
              <input name="bidangId" className={inputClass} />
            </FormField>
            <FormField label="Nama Jabatan" name="namaJabatan">
              <input name="namaJabatan" required maxLength={150} className={inputClass} />
            </FormField>
            <FormField label="Urutan Tampilan" name="urutanTampilan">
              <input name="urutanTampilan" type="number" min={0} defaultValue={0} className={inputClass} />
            </FormField>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Jabatan ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada jabatan" />
        ) : (
          <div className="rounded-lg border divide-y text-sm">
            {rows.map((j) => (
              <div key={j.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="font-medium">{j.namaJabatan}</p>
                  <p className="text-xs text-muted-foreground">
                    unit: {labelUnit(j.unit)} · bidang: {j.bidang?.namaBidang ?? '—'} · urutan: {j.urutanTampilan}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <form action={async (fd) => { await updateJabatanAction(fd) }} className="inline">
                    <input name="id" value={j.id} hidden />
                    <input name="unitId" value={j.unitId} hidden />
                    <input name="bidangId" value={j.bidangId ?? ''} hidden />
                    <input name="namaJabatan" value={j.namaJabatan} hidden />
                    <input name="urutanTampilan" value={String(j.urutanTampilan)} hidden />
                    <button type="submit" className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</button>
                  </form>
                  <form action={async (fd) => { await deleteJabatanAction(fd) }} className="inline" onSubmit={(e) => { if (!confirm('Hapus jabatan ini?')) e.preventDefault() }}>
                    <input name="id" value={j.id} hidden />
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
