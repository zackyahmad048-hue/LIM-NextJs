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

type Props = {
  params: Promise<{ nomor: string; periode: string }>
}

export default async function LaporanDetailPage({ params }: Props) {
  const { nomor: raw, periode } = await params
  const angka = Number(raw)
  if (!NOMOR_LAPORAN.includes(angka as NomorLaporan)) notFound()
  const nomor = angka as NomorLaporan

  const allowed = await withModuleGuard('safari', 'read', async () => true)
  if (allowed === null) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  }

  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />

  const [semuaPanitia, laporan] = await Promise.all([listPanitiaSafari(), findLaporan(nomor, periode)])

  const boleh = await bisaIsiPanitiaManaPun(session.user.role)
  let panitia = semuaPanitia
  if (!boleh) {
    const akun = await findAkunByEmail(session.user.email)
    panitia = akun?.panitiaSafariDaerahId
      ? semuaPanitia.filter((item) => item.id === akun.panitiaSafariDaerahId)
      : []
  }

  const status = laporan?.status ?? 'DRAFT'
  const periodeAda = laporan?.periode ?? periode

  const isDikirim = status === 'DIKIRIM'
  const isDraft = status === 'DRAFT'

  return (
    <div className="space-y-6">
      <PageHeader
        title={LAPORAN_JUDUL[nomor]}
        description={`Periode: ${periodeAda} • Status: ${status}`}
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
        />

        {/* Aksi untuk role pengelola */}
        {boleh && isDikirim && (
          <div className="mt-4 flex gap-3">
            <form action={async () => {
              await fetch(`/api/fresh/laporan/${nomor}/proses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ periode: periodeAda, action: 'TERIMA' }),
              })
              window.location.reload()
            }}>
              <button type="button" className="rounded-md bg-success px-3 py-1.5 text-sm font-medium text-success-foreground hover:bg-success/90">
                Terima
              </button>
            </form>
            <form action={async () => {
              await fetch(`/api/fresh/laporan/${nomor}/proses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ periode: periodeAda, action: 'DITOLAK' }),
              })
              window.location.reload()
            }}>
              <button type="button" className="rounded-md bg-destructive px-3 py-1.5 text-sm font-medium text-destructive-foreground hover:bg-destructive/90">
                Tolak
              </button>
            </form>
          </div>
        )}

        {isDraft && boleh && (
          <form action={async () => {
            await fetch(`/api/fresh/laporan/${nomor}/kirim`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ periode: periodeAda }),
            })
            window.location.reload()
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