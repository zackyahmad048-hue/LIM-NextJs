import Link from 'next/link'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { BlokKartuAdmin, BlokPintasan } from './beranda-admin'
import { Blok } from './beranda-admin'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'
import type { OwnerDashboardExtras } from '@/modules/shared/application/get-owner-dashboard-extras'
import type { LIMSession } from '@/types/auth'

/**
 * Beranda Owner: overview (termasuk satu antrean Perlu Tindakan) lebih dulu,
 * diikuti ringkasan Safari, akun pengguna, dan pintasan.
 */
export function BerandaOwner({
  actor,
  session,
  extras,
  bolehTambah,
  children,
}: {
  actor: BerandaActor
  session: LIMSession
  extras: OwnerDashboardExtras
  bolehTambah: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-6">
      {children}
      <Separator />

      <Blok>
        <BlokKartuAdmin actor={actor} session={session} />
      </Blok>
      <Separator />

      <FormSection title="Akun pengguna">
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-md border px-3 py-2">
            <dt className="min-h-10 text-muted-foreground">Akun baru (7 hari terakhir)</dt>
            <dd className="text-lg font-semibold">{extras.akunBaru7Hari} akun</dd>
          </div>
          <div className="rounded-md border px-3 py-2">
            <dt className="min-h-10 text-muted-foreground">Akun nonaktif</dt>
            <dd className="text-lg font-semibold">{extras.akunNonaktif} akun</dd>
          </div>
        </dl>
        <Link
          href="/dashboard/pengguna"
          className="mt-3 inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm hover:bg-muted"
        >
          Kelola pengguna
        </Link>
      </FormSection>
      <Separator />

      <BlokPintasan bolehTambah={bolehTambah} />
    </div>
  )
}
