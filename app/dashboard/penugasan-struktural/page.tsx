import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { createPenugasanStrukturalAction } from '@/modules/kepengurusan/presentation/actions/create-penugasan-struktural.action'
import { updatePenugasanStrukturalAction } from '@/modules/kepengurusan/presentation/actions/update-penugasan-struktural.action'
import { deletePenugasanStrukturalAction } from '@/modules/kepengurusan/presentation/actions/delete-penugasan-struktural.action'
import { listPenugasanStruktural } from '@/modules/kepengurusan/application/penugasan-struktural'
import { PrismaPenugasanStrukturalRepository } from '@/modules/kepengurusan/infrastructure/prisma-penugasan-struktural.repository'

export const instant = false

const repo = new PrismaPenugasanStrukturalRepository()

export default async function PenugasanStrukturalPage() {
  const rows = await withModuleGuard('kepengurusan', 'read', () => listPenugasanStruktural(repo))
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul kepengurusan." />

  return (
    <div className="space-y-8">
      <PageHeader title="Penugasan Struktural" />

      <section className="max-w-2xl space-y-3">
        <h2 className="font-medium">Buat Penugasan</h2>
        <ActionForm action={createPenugasanStrukturalAction} submitLabel="Buat Penugasan">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="User" name="userId">
              <input name="userId" required className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Jabatan" name="jabatanId">
              <input name="jabatanId" required className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Periode" name="periodeId">
              <input name="periodeId" required className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Tanggal Mulai (ops.)" name="tanggalMulai">
              <input name="tanggalMulai" type="datetime-local" className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Tanggal Selesai (ops.)" name="tanggalSelesai">
              <input name="tanggalSelesai" type="datetime-local" className="w-full rounded-md border bg-transparent px-3 py-2" />
            </FormField>
            <FormField label="Aktif" name="isActive">
              <select name="isActive" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="true">Ya</option>
                <option value="false">Tidak</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Penugasan ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada penugasan" />
        ) : (
          <div className="rounded-lg border divide-y text-sm">
            {rows.map((pn) => (
              <div key={pn.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="font-medium">user {pn.userId} → jabatan {pn.jabatanId}</p>
                  <p className="text-xs text-muted-foreground">periode: {pn.periodeId} · aktif: {pn.isActive ? 'Ya' : 'Tidak'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <form action={async (fd) => { await updatePenugasanStrukturalAction(fd) }} className="inline">
                    <input name="id" value={pn.id} hidden />
                    <input name="userId" value={pn.userId} hidden />
                    <input name="jabatanId" value={pn.jabatanId} hidden />
                    <input name="periodeId" value={pn.periodeId} hidden />
                    <input name="tanggalMulai" value={pn.tanggalMulai?.toISOString() ?? ''} hidden />
                    <input name="tanggalSelesai" value={pn.tanggalSelesai?.toISOString() ?? ''} hidden />
                    <input name="isActive" value={String(pn.isActive)} hidden />
                    <button type="submit" className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted">Ubah</button>
                  </form>
                  <form action={async (fd) => { await deletePenugasanStrukturalAction(fd) }} className="inline" onSubmit={(e) => { if (!confirm('Hapus penugasan ini?')) e.preventDefault() }}>
                    <input name="id" value={pn.id} hidden />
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
