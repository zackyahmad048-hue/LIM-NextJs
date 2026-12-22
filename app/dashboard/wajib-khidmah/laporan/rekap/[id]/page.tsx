import { notFound } from 'next/navigation'
import { withRequiredSessionTenant } from '@/lib/auth'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { RekapBulananPage } from '@/app/dashboard/wajib-khidmah/laporan/rekap-bulanan'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

interface Props {
  params: Promise<{ id: string }>
  searchParams?: Promise<{ bulan?: string; tahun?: string }>
}

export default async function RekapBulananPageRoute({ params, searchParams }: Props) {
  const { id } = await params
  const searchParamsResolved = await searchParams?.catch(() => ({})) ?? {}
  const { bulan, tahun } = searchParamsResolved as { bulan?: string; tahun?: string }
  const penugasan = await withRequiredSessionTenant(() => listPenugasan())
  const found = penugasan.find((p) => p.id === id)

  if (!found) notFound()

  const bulanNum = parseInt(bulan ?? new Date().getMonth() + 1 + '')
  const tahunNum = parseInt(tahun ?? new Date().getFullYear() + '')

  return (
    <RekapBulananPage penugasanId={id} initialBulan={bulanNum} initialTahun={tahunNum} />
  )
}