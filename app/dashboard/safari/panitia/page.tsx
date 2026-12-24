import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Panitia Safari Daerah' }
import { redirectKeHub } from '@/modules/safari/presentation/redirect-ke-hub'

// Rute lama digabung ke hub bertab; tautan lama tetap hidup lewat redirect 308.
export default async function RedirectKeHubPanitia({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  await redirectKeHub('panitia', searchParams)
}
