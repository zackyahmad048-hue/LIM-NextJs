// modules/wajib-khidmah/presentation/queries/fetch-rekap-bulanan.query.ts
import { fetchRekapBulanan as fetchRekapBulananApp } from '@/modules/wajib-khidmah/application/queries/fetch-rekap-bulanan.query'
import type { RekapBulanan } from '@/modules/wajib-khidmah/domain/absensi.types'

export async function fetchRekapBulanan(
  penugasanId: string,
  bulan: number,
  tahun: number
): Promise<{ data: RekapBulanan | null }> {
  const data = await fetchRekapBulananApp(penugasanId, bulan, tahun)
  return { data }
}