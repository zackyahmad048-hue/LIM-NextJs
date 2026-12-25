import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Delegasi & Panitia' }
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import type { Role } from '@/generated/client'
import { tabYangBoleh, type TabSafari } from '@/modules/safari/presentation/safari-tabs'
import DelegasiPanel from '@/modules/safari/presentation/panels/delegasi-panel'
import PanitiaPanel from '@/modules/safari/presentation/panels/panitia-panel'
import AkunPanitiaPanel from '@/modules/safari/presentation/panels/akun-panitia-panel'
import BasecampPanel from '@/modules/safari/presentation/panels/basecamp-panel'
import SidakPanel from '@/modules/safari/presentation/panels/sidak-panel'

export const instant = false

function TabBar({ tabs, aktif }: { tabs: TabSafari[]; aktif?: string }) {
  if (tabs.length < 2) return null
  return (
    <nav className="flex flex-wrap gap-2 text-sm" aria-label="Bagian Safari">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={`/dashboard/safari/delegasi?tab=${t.key}`}
          aria-current={t.key === aktif ? 'page' : undefined}
          className={
            t.key === aktif
              ? 'rounded-md bg-primary px-3 py-1 text-primary-foreground'
              : 'rounded-md border px-3 py-1 hover:bg-muted'
          }
        >
          {t.label}
        </Link>
      ))}
    </nav>
  )
}

export default async function SafariDelegasiHubPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const diminta = typeof params.tab === 'string' ? params.tab : 'delegasi'

  const info = await withModuleGuard('safari', 'read', async () => {
    const session = await getSession()
    const role = session?.user.role as Role | undefined
    const tabs = tabYangBoleh(role)
    return { tabs, dipilih: tabs.find((t) => t.key === diminta) ?? null }
  })
  if (info === null) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  }

  const { tabs, dipilih } = info
  if (!dipilih) {
    return (
      <div className="space-y-6">
        <PageHeader title="Safari Ramadan" />
        <TabBar tabs={tabs} />
        <EmptyState
          title="Bagian tidak tersedia"
          description="Bagian ini tidak terbuka untuk peran Anda. Pilih bagian lain di atas."
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title={dipilih.judul} description={dipilih.deskripsi} />
      <TabBar tabs={tabs} aktif={dipilih.key} />
      {dipilih.key === 'delegasi' ? <DelegasiPanel searchParams={searchParams} /> : null}
      {dipilih.key === 'panitia' ? <PanitiaPanel searchParams={searchParams} /> : null}
      {dipilih.key === 'basecamp' ? <BasecampPanel searchParams={searchParams} /> : null}
      {dipilih.key === 'sidak' ? <SidakPanel /> : null}
      {dipilih.key === 'akun-panitia' ? <AkunPanitiaPanel /> : null}
    </div>
  )
}
