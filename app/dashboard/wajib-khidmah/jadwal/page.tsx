import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Jadwal Tahun Ajaran' }
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listTahunAjaran } from '@/modules/wajib-khidmah/application/wajib-khidmah-operations'
import { updateJadwalTahunAjaranAction } from '@/modules/wajib-khidmah/presentation/actions/update-jadwal-tahun-ajaran.action'
import type { LIMSession } from '@/types/auth'

// Membaca sesi/DB tiap request; navigasi boleh menunggu.
export const instant = false

const iso = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : '')

export default function JadwalTahunAjaranPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Wajib Khidmah — Jadwal Tahun Ajaran" />
      <JadwalList />
    </div>
  )
}

async function JadwalList() {
  const rows = await withModuleGuard('wajib-khidmah', 'read', (session: LIMSession) => listTahunAjaran({
    userId: session.user.id,
    role: session.user.role,
    accountType: session.user.accountType,
  }))
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  if (rows.length === 0) return <EmptyState title="Belum ada tahun ajaran" description="Tambahkan tahun ajaran terlebih dahulu." />

  const canEdit = (await withModuleGuard('wajib-khidmah', 'update', async () => true)) === true

  return (
    <div className="space-y-6">
      {rows.map((ta) => (
        <section key={ta.id} className="max-w-3xl space-y-3 rounded-lg border p-4">
          <h2 className="font-medium">{ta.tahun} {ta.isActive ? '· aktif' : ''}</h2>
          {canEdit ? (
            <ActionForm action={updateJadwalTahunAjaranAction} submitLabel="Simpan Jadwal">
              <input type="hidden" name="tahunAjaranId" value={ta.id} />
              <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="Buka pendaftaran" name="tanggalBukaPendaftaran">
                  <input id={`buka-${ta.id}`} name="tanggalBukaPendaftaran" type="date" defaultValue={iso(ta.tanggalBukaPendaftaran)} className="w-full rounded-md border bg-transparent px-3 py-2" />
                </FormField>
                <FormField label="Tutup pendaftaran" name="tanggalTutupPendaftaran">
                  <input id={`tutup-${ta.id}`} name="tanggalTutupPendaftaran" type="date" defaultValue={iso(ta.tanggalTutupPendaftaran)} className="w-full rounded-md border bg-transparent px-3 py-2" />
                </FormField>
                <FormField label="Seleksi lembaga" name="tanggalSeleksiLembaga">
                  <input id={`seleksi-${ta.id}`} name="tanggalSeleksiLembaga" type="date" defaultValue={iso(ta.tanggalSeleksiLembaga)} className="w-full rounded-md border bg-transparent px-3 py-2" />
                </FormField>
              </div>
            </ActionForm>
          ) : (
            <dl className="grid gap-2 text-sm sm:grid-cols-3">
              <div><dt className="text-muted-foreground">Buka pendaftaran</dt><dd>{iso(ta.tanggalBukaPendaftaran) || '—'}</dd></div>
              <div><dt className="text-muted-foreground">Tutup pendaftaran</dt><dd>{iso(ta.tanggalTutupPendaftaran) || '—'}</dd></div>
              <div><dt className="text-muted-foreground">Seleksi lembaga</dt><dd>{iso(ta.tanggalSeleksiLembaga) || '—'}</dd></div>
            </dl>
          )}
        </section>
      ))}
    </div>
  )
}
