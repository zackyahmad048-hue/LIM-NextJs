import { notFound } from 'next/navigation'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession, withModuleGuard } from '@/lib/auth'
import {
  NOMOR_LAPORAN,
  LAPORAN_JUDUL,
  LAPORAN_FIELDS,
  type NomorLaporan,
} from '@/modules/fresh-start/domain/laporan.schema'
import { findLaporan, listPanitiaSafari } from '@/modules/fresh-start/application/laporan-service'
import { findAkunByEmail } from '@/modules/fresh-start/application/akun-service'
import { bisaIsiPanitiaManaPun } from '@/modules/fresh-start/application/panitia-akses'
import { LaporanForm } from '@/modules/fresh-start/presentation/components/laporan-form'
import { saveLaporanAction } from '@/modules/fresh-start/presentation/actions/save-laporan.action'
import { kirimLaporanAction } from '@/modules/fresh-start/presentation/actions/kirim-laporan.action'
import { prosesLaporanAction } from '@/modules/fresh-start/presentation/actions/proses-laporan.action'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

type Props = {
  params: Promise<{ nomor: string; periode: string }>
  searchParams: Promise<{ panitia?: string }>
}

export default async function LaporanDetailPage({ params, searchParams }: Props) {
  const { nomor: raw, periode } = await params
  const { panitia: panitiaParam } = await searchParams
  const angka = Number(raw)
  if (!NOMOR_LAPORAN.includes(angka as NomorLaporan)) notFound()
  const nomor = angka as NomorLaporan

  const allowed = await withModuleGuard('safari', 'read', async () => true)
  if (allowed === null) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  }

  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />

  const boleh = await bisaIsiPanitiaManaPun(session.user.role)
  const { semuaPanitia, laporan, panitiaSendiriId } = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    async (db) => {
      const akun = boleh ? null : await findAkunByEmail(session.user.email, db)
      const panitiaSendiriId = akun?.panitiaSafariDaerahId ?? undefined
      const [semua, lap] = await Promise.all([
        listPanitiaSafari(db),
        // Non-pengelola hanya melihat laporan panitianya. Pengelola mengikuti
        // ?panitia= dari tautan Review (tanpa itu ambil yang terakhir diubah).
        findLaporan(nomor, periode, panitiaSendiriId ?? panitiaParam, db),
      ])
      return { semuaPanitia: semua, laporan: lap, panitiaSendiriId }
    },
  )

  const panitia = boleh
    ? semuaPanitia
    : panitiaSendiriId
      ? semuaPanitia.filter((item) => item.id === panitiaSendiriId)
      : []

  const status = laporan?.status ?? 'DRAFT'
  const periodeAda = laporan?.periode ?? periode

  const isDikirim = status === 'DIKIRIM'
  const isDraft = status === 'DRAFT'

  return (
    <div className="space-y-6">
      <PageHeader
        title={LAPORAN_JUDUL[nomor]}
        description={`Periode: ${periodeAda} • Status: ${status}${laporan ? ` • Terakhir diubah: ${laporan.updatedAt.toLocaleString('id-ID')}` : ''}`}
        actions={
          <Link href="/dashboard/fresh/laporan" className="text-sm underline">
            Daftar Laporan
          </Link>
        }
      />

      <section className="max-w-3xl space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">
          {laporan ? 'Edit Laporan' : 'Isi Laporan Baru'}
        </h2>
        <LaporanForm
          action={saveLaporanAction.bind(null, nomor)}
          fields={LAPORAN_FIELDS[nomor]}
          panitia={panitia}
          nomor={nomor}
          periode={periodeAda}
          initialValues={laporan?.nilai}
          initialPanitiaId={laporan?.panitiaSafariDaerah.id}
        />

        {/* Aksi untuk role pengelola */}
        {boleh && isDikirim && laporan && (
          <div className="mt-4 flex gap-3">
            <form action={async () => {
              'use server'
              await prosesLaporanAction(nomor, laporan.panitiaSafariDaerah.id, periodeAda, 'TERIMA', { ok: false, message: '' })
            }}>
              <button type="submit" className="rounded-md bg-success px-3 py-1.5 text-sm font-medium text-success-foreground hover:bg-success/90">
                Terima
              </button>
            </form>
            <form action={async () => {
              'use server'
              await prosesLaporanAction(nomor, laporan.panitiaSafariDaerah.id, periodeAda, 'TOLAK', { ok: false, message: '' })
            }}>
              <button type="submit" className="rounded-md bg-destructive px-3 py-1.5 text-sm font-medium text-destructive-foreground hover:bg-destructive/90">
                Tolak
              </button>
            </form>
          </div>
        )}

        {isDraft && boleh && laporan && (
          <form action={async () => {
            'use server'
            await kirimLaporanAction(nomor, laporan.panitiaSafariDaerah.id, periodeAda, { ok: false, message: '' })
          }}>
            <button type="submit" className="mt-4 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Kirim Laporan
            </button>
          </form>
        )}

        {status === 'DITERIMA' && (
          <div className="mt-4 rounded-md bg-success/10 border border-success/20 p-3 text-sm">
            <span className="font-medium">Laporan sudah diterima.</span>
          </div>
        )}
        {status === 'DITOLAK' && (
          <div className="mt-4 rounded-md bg-destructive/10 border border-destructive/20 p-3 text-sm">
            <span className="font-medium">Laporan ditolak.</span>
          </div>
        )}
      </section>
    </div>
  )
}