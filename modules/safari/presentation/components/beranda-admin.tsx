import { Suspense } from 'react'
import Link from 'next/link'
import { runWithSessionTenant } from '@/lib/auth'
import type { LIMSession } from '@/types/auth'
import { BerandaBlockErrorBoundary } from '@/components/dashboard/beranda-block'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { getBerandaAdminSafariPage } from '@/modules/safari/presentation/queries/get-beranda-safari.query'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'

type BlokProps = { actor: BerandaActor; session: LIMSession }

export function Blok({ children }: { children: React.ReactNode }) {
  return (
    <BerandaBlockErrorBoundary>
      <Suspense fallback={<Skeleton className="h-32 w-full" />}>{children}</Suspense>
    </BerandaBlockErrorBoundary>
  )
}

export async function BlokKartuAdmin({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaAdminSafariPage(actor))
  const kartu = [
    { label: 'Panitia Safari Daerah', nilai: `${data.jumlahPanitia} panitia` },
    { label: 'Delegasi aktif', nilai: `${data.delegasiAktif} orang` },
    { label: 'Jurnal hari ini', nilai: `${data.jurnalHariIni} terkirim` },
    { label: 'Laporan lengkap', nilai: `${data.panitiaLaporanLengkap} dari ${data.jumlahPanitia} panitia` },
  ]
  return (
    <FormSection title="Safari Ramadan hari ini">
      <dl className="grid grid-cols-2 gap-3 text-sm">
        {kartu.map((k) => (
          <div key={k.label} className="rounded-md border px-3 py-2">
            <dt className="min-h-10 text-muted-foreground">{k.label}</dt>
            <dd className="text-lg font-semibold">{k.nilai}</dd>
          </div>
        ))}
      </dl>
    </FormSection>
  )
}

export async function BlokPerluPerhatian({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaAdminSafariPage(actor))
  const kosong = data.belumMengisiHariIni.length === 0 && data.panitiaBelumLengkap.length === 0
  return (
    <FormSection title="Perlu perhatian">
      {kosong ? (
        <p className="text-sm text-muted-foreground">Tidak ada yang perlu diperhatikan hari ini. Semua delegasi sudah mengisi dan laporan sudah terkirim.</p>
      ) : (
        <div className="space-y-3 text-sm">
          {data.belumMengisiHariIni.length > 0 && (
            <div>
              <p className="font-medium">Belum mengisi jurnal hari ini</p>
              <ul className="mt-1 space-y-1">
                {data.belumMengisiHariIni.slice(0, 5).map((b) => (
                  <li key={b.delegasiId} className="rounded-md border px-3 py-2">
                    {b.namaLengkap}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.panitiaBelumLengkap.length > 0 && (
            <div>
              <p className="font-medium">Panitia yang laporannya belum lengkap</p>
              <ul className="mt-1 space-y-1">
                {data.panitiaBelumLengkap.slice(0, 5).map((p) => (
                  <li key={p.id} className="rounded-md border px-3 py-2">
                    {p.label} — Laporan {p.kurang.join(', ')} belum terkirim
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href="/dashboard/safari/jurnal" className="inline-flex min-h-11 items-center text-sm text-primary-text hover:underline">
            Lihat jurnal hari ini
          </Link>
        </div>
      )}
    </FormSection>
  )
}

/** Pintasan tambah: hanya dirender bila peran berhak (dari matriks yang ada). */
export function BlokPintasan({ bolehTambah }: { bolehTambah: boolean }) {
  if (!bolehTambah) return null
  return (
    <FormSection title="Pintasan">
      <div className="flex flex-wrap gap-2">
        <Link
          href="/dashboard/safari/delegasi"
          className="inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm hover:bg-muted"
        >
          Tambah panitia
        </Link>
        <Link
          href="/dashboard/safari/delegasi"
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Tambah delegasi
        </Link>
      </div>
    </FormSection>
  )
}

export function BerandaAdminSafari({
  actor,
  session,
  gregorian,
  bolehTambah,
}: BlokProps & { gregorian: string; bolehTambah: boolean }) {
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
      <BlokPintasan bolehTambah={bolehTambah} />
    </div>
  )
}
