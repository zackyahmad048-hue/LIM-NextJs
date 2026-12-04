import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { withRequiredSessionTenant } from '@/lib/auth'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default function WkPenugasanPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Wajib Khidmah — Penugasan"
        actions={
          <>
            <Link href="/dashboard/wajib-khidmah/permohonan" className="rounded-md border px-3 py-2 text-sm">Permohonan</Link>
            <Link href="/dashboard/wajib-khidmah/laporan" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">Input Laporan</Link>
          </>
        }
      />
      <PenugasanList />
    </div>
  )
}

async function PenugasanList() {
  const rows = await withRequiredSessionTenant(() => listPenugasan())
  if (rows.length === 0) return <EmptyState title="Belum ada penugasan" description="Penugasan guru bantu akan tampil di sini." />
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-left">
          <tr>
            <th className="p-3">Guru Bantu</th>
            <th className="p-3">Lembaga</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3">{p.guruBantu?.user.name ?? p.guruBantuId}</td>
              <td className="p-3">{p.lembaga?.namaLembaga ?? p.lembagaId}</td>
              <td className="p-3">{p.status}</td>
              <td className="p-3 text-right">
                <Link href={`/dashboard/wajib-khidmah/laporan/absensi/${p.id}`} className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted">
                  Absensi Harian
                </Link>{' '}
                <Link href={`/dashboard/wajib-khidmah/laporan/rekap/${p.id}`} className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-muted-foreground hover:bg-muted">
                  Rekap Bulanan
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
