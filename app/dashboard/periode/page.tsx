import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { createPeriodeAction } from '@/modules/kepengurusan/presentation/actions/create-periode.action'
import { updatePeriodeAction } from '@/modules/kepengurusan/presentation/actions/update-periode.action'
import { deletePeriodeAction } from '@/modules/kepengurusan/presentation/actions/delete-periode.action'
import { listPeriode } from '@/modules/kepengurusan/application/periode'
import { PrismaPeriodeRepository } from '@/modules/kepengurusan/infrastructure/prisma-periode.repository'

export const instant = false

const repo = new PrismaPeriodeRepository()

export default async function PeriodePage() {
  const rows = await withModuleGuard('kepengurusan', 'read', () => listPeriode(repo))
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul kepengurusan." />

  return (
    <div className="space-y-8">
      <PageHeader title="Periode Khidmat" />

      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Periode</h2>
        <ActionForm action={createPeriodeAction} submitLabel="Buat Periode">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Nama Periode" name="namaPeriode">
              <input name="namaPeriode" required maxLength={100} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Tahun Mulai" name="tahunMulai">
              <input name="tahunMulai" type="number" required min={1900} max={2100} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Tahun Selesai" name="tahunSelesai">
              <input name="tahunSelesai" type="number" required min={1900} max={2100} className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Aktif" name="isActive">
              <select name="isActive" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="false">Tidak</option>
                <option value="true">Ya</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Periode ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada periode" />
        ) : (
          <div className="rounded-lg border divide-y text-sm">
            {rows.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="font-medium">{p.namaPeriode}</p>
                  <p className="text-xs text-muted-foreground">{p.tahunMulai} – {p.tahunSelesai} · aktif: {p.isActive ? 'Ya' : 'Tidak'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <form action={async (fd) => { await updatePeriodeAction(fd) }} className="inline">
                    <input name="id" value={p.id} hidden />
                    <input name="namaPeriode" value={p.namaPeriode} hidden />
                    <input name="tahunMulai" value={String(p.tahunMulai)} hidden />
                    <input name="tahunSelesai" value={String(p.tahunSelesai)} hidden />
                    <input name="isActive" value={String(p.isActive)} hidden />
                    <button type="submit" className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</button>
                  </form>
                  <form action={async (fd) => { await deletePeriodeAction(fd) }} className="inline" onSubmit={(e) => { if (!confirm('Hapus periode ini?')) e.preventDefault() }}>
                    <input name="id" value={p.id} hidden />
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
