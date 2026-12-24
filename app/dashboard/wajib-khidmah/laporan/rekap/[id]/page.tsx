import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Rekap Bulanan' }
import { notFound } from 'next/navigation'
import { withRequiredSessionTenant } from '@/lib/auth'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { RekapBulananPage } from '@/app/dashboard/wajib-khidmah/laporan/rekap-bulanan'
import { getJakartaDateParts } from '@/modules/shared/domain/jakarta-date'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

interface Props {
  params: Promise<{ id: string }>
  searchParams?: Promise<{ bulan?: string; tahun?: string }>
}

export default async function RekapBulananPageRoute({ params, searchParams }: Props) {
  const { id } = await params
  const { bulan, tahun } = (await searchParams) ?? {}
  const penugasan = await withRequiredSessionTenant(() => listPenugasan())
  const found = penugasan.find((p) => p.id === id)

  if (!found) notFound()

  // Validasi bulan 1-12, fallback ke bulan WIB sekarang
  const bulanNum = (() => {
    const n = parseInt(bulan ?? '', 10)
    return Number.isFinite(n) && n >= 1 && n <= 12 ? n : getJakartaDateParts(new Date()).month
  })()

  // Validasi tahun wajar (2020-2035), fallback ke tahun WIB sekarang
  const tahunNum = (() => {
    const n = parseInt(tahun ?? '', 10)
    return Number.isFinite(n) && n >= 2020 && n <= 2035 ? n : getJakartaDateParts(new Date()).year
  })()

  return (
    <RekapBulananPage penugasanId={id} initialBulan={bulanNum} initialTahun={tahunNum} />
  )
}