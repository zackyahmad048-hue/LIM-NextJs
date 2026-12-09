import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession, withModuleGuard } from '@/lib/auth'
import { NOMOR_LAPORAN, LAPORAN_JUDUL } from '@/modules/fresh-start/domain/laporan.schema'

export default async function FreshLaporanIndexPage() {
  const allowed = await withModuleGuard('safari', 'read', async () => true)
  if (allowed === null) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  }
  const session = await getSession()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Laporan Safari Ramadan (Dev)"
        description="Kerangka fresh-start — menulis ke DB dev terisolasi, bukan database produksi."
        actions={
          <>
            {session?.user.role === 'OWNER' && (
              <Link href="/dashboard/fresh/akun" className="text-sm underline">Pemetaan Akun → Panitia (Owner)</Link>
            )}
            <Link href={`/dashboard/fresh/jurnal?tanggal=${new Date().toISOString().split('T')[0]}`} className="text-sm underline">
              Jurnal Harian
            </Link>
          </>
        }
      />
      <ul className="space-y-2">
        {NOMOR_LAPORAN.map((nomor) => (
          <li key={nomor}>
            <Link href={`/dashboard/fresh/laporan/${nomor}`} className="block rounded-lg border p-4 text-sm hover:bg-muted/50">
              <span className="font-medium">{LAPORAN_JUDUL[nomor]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
