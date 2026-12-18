import { permanentRedirect } from 'next/navigation'

/**
 * Redirect rute lama Safari ke hub bertab `/dashboard/safari/delegasi`.
 * Parameter query lama ikut dibawa supaya tautan yang beredar tidak kehilangan filter.
 */
export async function redirectKeHub(
  tab: string,
  searchParams: Promise<Record<string, string | string[] | undefined>>,
): Promise<never> {
  const params = await searchParams
  const qs = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (key === 'tab') continue
    if (typeof value === 'string' && value !== '') qs.set(key, value)
  }
  qs.set('tab', tab)
  permanentRedirect(`/dashboard/safari/delegasi?${qs.toString()}`)
  // permanentRedirect melempar NEXT_REDIRECT; baris ini tidak tercapai.
}
