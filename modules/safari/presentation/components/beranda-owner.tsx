import Link from 'next/link'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { BlokKartuAdmin, BlokPerluPerhatian, BlokPintasan } from './beranda-admin'
import { Blok } from './beranda-admin'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'
import type { OwnerDashboardExtras } from '@/modules/shared/application/get-owner-dashboard-extras'
import type { LIMSession } from '@/types/auth'

/**
 * Beranda Owner: blok admin Safari + kartu akun, lalu beranda Owner lama
 * (kepengurusan & program) yang diteruskan sebagai children dari halaman.
 */
export function BerandaOwner({
  actor,
  session,
  gregorian,
  extras,
  bolehTambah,
  children,
}: {
  actor: BerandaActor
  session: LIMSession
  gregorian: string
  extras: OwnerDashboardExtras
  bolehTambah: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="hidden text-xl font-semibold md:block">Beranda</h1>
        <p className="text-sm text-muted-foreground">{gregorian}</p>
      </div>

      <Blok>
        <BlokKartuAdmin actor={actor} session={session} />
      </Blok>
      <Separator />
      <Blok>
        <BlokPerluPerhatian actor={actor} session={session} />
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
      {bolehTambah && <Separator />}

      {children}
    </div>
  )
}
