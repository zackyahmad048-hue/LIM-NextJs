import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { StatusBadge } from '@/components/data/status-badge'
import { EmptyState } from '@/components/data/states'
import { buttonVariants } from '@/components/ui/button'
import { Reveal } from '@/components/motion/reveal'
import { RevealUp } from '@/components/motion/reveal-up'
import { VerifiedMark } from '@/components/motion/verified-mark'
import { getLetterForVerification } from '@/modules/letter/presentation/queries/get-letter-for-verification.query'
import { letterStatusVariant } from '@/modules/letter/presentation/letter-status-variant'
import { runWithTenantContext } from '@/lib/tenant-context'

export const metadata: Metadata = { title: 'Hasil Verifikasi' }

// Nomor surat baru ada setelah SENT; hanya status ini yang diberi tanda centang.
const statusTerbit = new Set(['SENT', 'ARCHIVED'])
// Peta status enum ke label bahasa Indonesia
const statusLabelId = {
  DIKETIK: 'Diketik',
  REVIEW: 'Ditinjau',
  APPROVED: 'Disetujui',
  SENT: 'Terkirim',
  ARCHIVED: 'Diarsipkan',
}

async function Hasil({ params }: { params: Promise<{ kode: string }> }) {
  const { kode } = await params
  const letter = await runWithTenantContext({ scope: 'PUBLIC', unitId: null, userId: null }, () => getLetterForVerification(kode))
  if (!letter) {
    return (
      <EmptyState
        title="Kode tidak valid"
        description="Periksa kembali kode verifikasi Anda."
        action={
          <Link href="/verifikasi" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Coba kode lain
          </Link>
        }
      />
    )
  }
  return (
    <Reveal>
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {statusTerbit.has(letter.status) && <VerifiedMark />}
            <p className="font-mono text-sm">{letter.nomorSurat ?? '—'}</p>
          </div>
          <StatusBadge label={statusLabelId[letter.status] ?? letter.status} variant={letterStatusVariant[letter.status] ?? 'neutral'} />
        </div>
        <h2 className="mt-5 text-xl leading-snug font-semibold text-balance">{letter.perihal}</h2>
        <dl className="mt-5 grid gap-4 border-t border-border pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Pengirim</dt>
            <dd className="mt-0.5 font-medium">{letter.pengirim}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Tanggal surat</dt>
            <dd className="mt-0.5 font-medium">
              {new Date(letter.tanggalSurat).toLocaleDateString('id-ID', { dateStyle: 'long' })}
            </dd>
          </div>
        </dl>
      </div>
    </Reveal>
  )
}

export default function HasilVerifikasiPage({ params }: { params: Promise<{ kode: string }> }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-10 sm:px-6 sm:py-12 lg:py-16">
      <RevealUp>
        <h1 className="text-[clamp(2rem,1.6rem+1.7vw,3rem)] leading-[1.12] font-semibold tracking-tight">Hasil Verifikasi</h1>
      </RevealUp>
      <div className="mt-8">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-muted" />}>
          <Hasil params={params} />
        </Suspense>
      </div>
    </div>
  )
}
