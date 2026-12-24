import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Permohonan Guru Bantu' }
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession, runWithSessionTenant } from '@/lib/auth'
import { getWkActionsForRole } from '@/modules/authorization/domain/matrix'
import { listPermohonanPending } from '@/modules/wajib-khidmah/presentation/queries/list-permohonan.query'
import { JENIS_KEAHLIAN_LABEL } from '@/modules/wajib-khidmah/domain/permohonan-guru-bantu.schema'
import { PermohonanTable } from './permohonan-table'

export const instant = false

const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' })

export default async function WkPermohonanPage() {
  const session = await getSession()
  if (!session || !getWkActionsForRole(session.user.role).includes('approve')) {
    return <EmptyState title="Akses ditolak" description="Halaman ini hanya untuk reviewer wajib khidmah." />
  }

  const rows = await runWithSessionTenant(session, () => listPermohonanPending())

  return (
    <div className="space-y-4">
      <PageHeader
        title="Wajib Khidmah — Permohonan"
        description="Review permohonan guru bantu dari lembaga."
      />

      {rows.length === 0 ? (
        <EmptyState
          title="Belum ada permohonan"
          description="Permohonan yang masuk akan tampil di sini untuk direview."
        />
      ) : (
        <PermohonanTable rows={rows.map((row) => ({
          id: row.id,
          namaLembaga: row.namaLembagaPendidikan,
          wilayah: `${row.kabupatenKota}, ${row.provinsi}`,
          jumlah: row.jumlahGuruDiminta,
          keahlian: JENIS_KEAHLIAN_LABEL[row.jenisKeahlian],
          tanggal: dateFormat.format(row.createdAt),
        }))} />
      )}
    </div>
  )
}
