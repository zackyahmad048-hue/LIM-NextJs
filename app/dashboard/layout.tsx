// app/dashboard/layout.tsx
import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { getSession, runWithSessionTenant } from '@/lib/auth'
import { Sidebar } from '@/components/layout/sidebar'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { MotionProvider } from '@/components/motion/motion-provider'
import { getUserScopeQuery } from '@/modules/authentication/presentation/queries/get-user-scope.query'
import { getDashboardBadgeCountsAction } from '@/modules/shared/presentation/actions/get-dashboard-badge-counts.action'
import type { Role, AccountType } from '@/generated/client'
import type { BadgeCounts } from '@/components/layout/nav-config'

// Halaman dashboard menarik data server di render; izinkan blocking saat prerender.
export const instant = false

// Tanpa JavaScript, elemen beranimasi tidak boleh tersembunyi.
const motionFallback = <style>{'[data-motion]{opacity:1!important;transform:none!important}'}</style>

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login?callbackUrl=/dashboard')
  const role = session.user.role as Role

  // Semua role menggunakan sidebar yang sama; OWNER tidak lagi memakai header horizontal.
  await runWithSessionTenant(session, () =>
    getUserScopeQuery({
      id: session.user.id,
      role,
      accountType: session.user.accountType as AccountType | undefined,
    }),
  )

  // Fetch badge counts from server action
  const badgeResult = await getDashboardBadgeCountsAction()
  const badgeCounts: BadgeCounts | undefined = badgeResult.success ? badgeResult.data : undefined

  return (
    <MotionProvider>
      <div className="relative flex min-h-[100dvh] text-foreground">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:ring-2 focus:ring-ring"
        >
          Lewati ke konten
        </a>
        <noscript>{motionFallback}</noscript>
        <Sidebar role={role} user={session.user} badgeCounts={badgeCounts} />
        <div className="flex min-w-0 flex-1 flex-col">
          <main id="konten-utama" className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl">
              <Breadcrumbs />
              {children}
            </div>
          </main>
        </div>
      </div>
    </MotionProvider>
  )
}