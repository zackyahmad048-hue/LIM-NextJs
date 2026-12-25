import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Absensi Harian' }
import { notFound } from 'next/navigation'
import { withRequiredSessionTenant } from '@/lib/auth'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { AttendanceForm } from '@/app/dashboard/wajib-khidmah/laporan/attendance-form'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

interface Props {
  params: Promise<{ id: string }>
}

export default async function AbsensiHarianPage({ params }: Props) {
  const { id } = await params
  const penugasan = await withRequiredSessionTenant(() => listPenugasan())
  const found = penugasan.find((p) => p.id === id)

  if (!found) notFound()

  const today = new Date()

  return (
    <div className="max-w-md mx-auto">
      <AttendanceForm penugasanId={id} hariIni={today} />
    </div>
  )
}