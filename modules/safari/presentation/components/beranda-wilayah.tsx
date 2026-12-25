import { Suspense } from 'react'
import Link from 'next/link'
import { runWithSessionTenant } from '@/lib/auth'
import type { LIMSession } from '@/types/auth'
import { BerandaBlockErrorBoundary } from '@/components/dashboard/beranda-block'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { getBerandaWilayahPage } from '@/modules/safari/presentation/queries/get-beranda-safari.query'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'

type BlokProps = { actor: BerandaActor; session: LIMSession }

function Blok({ children }: { children: React.ReactNode }) {
  return (
    <BerandaBlockErrorBoundary>
      <Suspense fallback={<Skeleton className="h-32 w-full" />}>{children}</Suspense>
    </BerandaBlockErrorBoundary>
  )
}

async function BlokRingkasan({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaWilayahPage(actor))
  if (data.jumlahPanitia === 0) {
    return (
      <FormSection title="Ringkasan wilayah">
        <p className="text-sm text-muted-foreground">Belum ada panitia di wilayah Anda.</p>
      </FormSection>
    )
  }
  return (
    <FormSection title="Ringkasan wilayah">
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md border px-3 py-2">
          <dt className="min-h-10 text-muted-foreground">Panitia Safari Daerah</dt>
          <dd className="text-lg font-semibold">{data.jumlahPanitia} panitia</dd>
        </div>
        <div className="rounded-md border px-3 py-2">
          <dt className="min-h-10 text-muted-foreground">Delegasi aktif</dt>
          <dd className="text-lg font-semibold">{data.delegasiAktif} orang</dd>
        </div>
        <div className="rounded-md border px-3 py-2">
          <dt className="min-h-10 text-muted-foreground">Jurnal terisi hari ini</dt>
          <dd className="text-lg font-semibold">
            {data.jurnalHariIni} dari {data.delegasiAktif} ({data.persenJurnalHariIni}%)
          </dd>
        </div>
        <div className="rounded-md border px-3 py-2">
          <dt className="min-h-10 text-muted-foreground">Laporan lengkap</dt>
          <dd className="text-lg font-semibold">
            {data.panitiaLaporanLengkap} dari {data.jumlahPanitia} panitia
          </dd>
        </div>
      </dl>
    </FormSection>
  )
}

async function BlokPanitiaTertinggal({ actor, session }: BlokProps) {
  const data = await runWithSessionTenant(session, () => getBerandaWilayahPage(actor))
  if (data.jumlahPanitia === 0) return null
  return (
    <FormSection title="Panitia yang perlu dibantu">
      {data.perluDibantu.length === 0 ? (
        <p className="text-sm text-muted-foreground">Semua panitia di wilayah Anda sudah beres hari ini.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {data.perluDibantu.map((p) => (
            <li key={p.panitiaId} className="rounded-md border px-3 py-2">
              <span className="font-medium">{p.label}</span>
              {p.belumMengisi > 0 && <span className="text-muted-foreground"> — {p.belumMengisi} delegasi belum mengisi hari ini</span>}
              {p.laporanKurang.length > 0 && (<span className="text-muted-foreground"> — Laporan {p.laporanKurang.join(', ')} belum terkirim</span>)}
            </li>
          ))}
        </ul>
      )}
      <Link href="/dashboard/safari/delegasi" className="mt-3 inline-flex min-h-11 items-center text-sm text-primary-text hover:underline">
        Lihat semua delegasi
      </Link>
    </FormSection>
  )
}

export function BerandaWilayah({ actor, session, gregorian }: BlokProps & { gregorian: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="hidden text-xl font-semibold md:block">Beranda</h1>
        <p className="text-sm text-muted-foreground">{gregorian}</p>
      </div>
      <Blok>
        <BlokRingkasan actor={actor} session={session} />
      </Blok>
      <Separator />
      <Blok>
        <BlokPanitiaTertinggal actor={actor} session={session} />
      </Blok>
    </div>
  )
}
