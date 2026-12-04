import { notFound } from 'next/navigation'
import { withRequiredSessionTenant } from '@/lib/auth'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { RekapBulananPage } from '@/app/dashboard/wajib-khidmah/laporan/rekap-bulanan'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

interface Props {
  params: { id: string }
  searchParams?: { bulan?: string; tahun?: string }
}

export default async function RekapBulananPageRoute({ params, searchParams }: Props) {
  const penugasan = await withRequiredSessionTenant(() => listPenugasan())
  const found = penugasan.find((p) => p.id === params.id)

  if (!found) notFound()

  const bulan = parseInt(searchParams?.bulan ?? new Date().getMonth() + 1 + '')
  const tahun = parseInt(searchParams?.tahun ?? new Date().getFullYear() + '')

  return (
    <RekapBulananPage penugasanId={params.id} initialBulan={bulan} initialTahun={tahun} />
  )
}