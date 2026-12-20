import { Suspense } from 'react'
import Link from 'next/link'
import { runWithSessionTenant } from '@/lib/auth'
import type { LIMSession } from '@/types/auth'
import { BerandaBlockErrorBoundary } from '@/components/dashboard/beranda-block'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import {
  getBerandaDelegasiJurnalPage,
  getBerandaDelegasiProfilPage,
} from '@/modules/safari/presentation/queries/get-beranda-safari.query'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'

const formatHari = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', timeZone: 'UTC' })

const PESAN_BELUM_TERHUBUNG = 'Akun Anda belum terhubung ke panitia/data delegasi. Hubungi pengurus.'

type BlokProps = { actor: BerandaActor; session: LIMSession }

function Blok({ fallback, children }: { fallback: React.ReactNode; children: React.ReactNode }) {
  return (
    <BerandaBlockErrorBoundary>
      <Suspense fallback={fallback}>{children}</Suspense>
    </BerandaBlockErrorBoundary>
  )
}

async function BlokStatusHariIni({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaDelegasiJurnalPage(actor))
  if (!data.terhubung) {
    return (
      <FormSection title="Jurnal hari ini">
        <p className="text-sm">{PESAN_BELUM_TERHUBUNG}</p>
      </FormSection>
    )
  }
  return (
    <FormSection title="Jurnal hari ini">
      {data.sudahHariIni ? (
        <div className="space-y-3">
          <p className="text-sm">Sudah terkirim hari ini. Terima kasih sudah mengisi.</p>
          <Link
            href="/dashboard/safari/jurnal"
            className="inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm hover:bg-muted"
          >
            Lihat jurnal saya
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm">Jurnal hari ini belum diisi.</p>
          {data.semuaBelum && (
            <p className="text-sm text-muted-foreground">Belum ada jurnal minggu ini. Isi jurnal hari ini untuk memulai.</p>
          )}
          <Link
            href="/dashboard/safari/jurnal"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto"
          >
            Isi jurnal hari ini
          </Link>
        </div>
      )}
    </FormSection>
  )
}

async function BlokTujuhHari({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaDelegasiJurnalPage(actor))
  if (!data.terhubung) return null
  return (
    <FormSection title="7 hari terakhir">
      <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {data.tujuhHari.map((h) => (
          <li key={h.tanggal.toISOString()} className="rounded-md border px-3 py-2">
            <span className="block font-medium">{formatHari.format(h.tanggal)}</span>
            <span className={h.sudah ? 'text-success' : 'text-muted-foreground'}>
              {h.sudah ? 'Sudah mengisi' : 'Belum mengisi'}
            </span>
          </li>
        ))}
      </ul>
    </FormSection>
  )
}

async function BlokProfil({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaDelegasiProfilPage(actor))
  if (!data.terhubung) return null
  return (
    <FormSection title="Profil singkat">
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Nama</dt>
          <dd className="font-medium">{data.nama}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Panitia Safari Daerah</dt>
          <dd className="font-medium">{data.panitiaLabel ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Kelas</dt>
          <dd className="font-medium">{data.kelas ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Bagian</dt>
          <dd className="font-medium">{data.bagian ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Status</dt>
          <dd className="font-medium">{data.statusLabel}</dd>
        </div>
      </dl>
    </FormSection>
  )
}

export function BerandaDelegasi({ actor, session, gregorian }: BlokProps & { gregorian: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="hidden text-xl font-semibold md:block">Beranda</h1>
        <p className="text-sm text-muted-foreground">{gregorian}</p>
      </div>
      <Blok fallback={<Skeleton className="h-32 w-full" />}>
        <BlokStatusHariIni actor={actor} session={session} />
      </Blok>
      <Blok fallback={<Skeleton className="h-32 w-full" />}>
        <BlokTujuhHari actor={actor} session={session} />
      </Blok>
      <Separator />
      <Blok fallback={<Skeleton className="h-32 w-full" />}>
        <BlokProfil actor={actor} session={session} />
      </Blok>
    </div>
  )
}
