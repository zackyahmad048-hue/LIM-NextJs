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
import { listLaporanBerpaginasi, listPanitiaSafari } from '@/modules/fresh-start/application/laporan-service'
import { findAkunByEmail } from '@/modules/fresh-start/application/akun-service'
import { bisaIsiPanitiaManaPun } from '@/modules/fresh-start/application/panitia-akses'
import { saveLaporanAction } from '@/modules/fresh-start/presentation/actions/save-laporan.action'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import { LaporanForm } from '@/modules/fresh-start/presentation/components/laporan-form'
import { LaporanTable } from '@/modules/fresh-start/presentation/components/laporan-table'

export default async function FreshLaporanFormPage({
  params,
  searchParams,
}: {
  params: Promise<{ nomor: string }>
  searchParams: Promise<{ halaman?: string; ukuran?: string; cari?: string; status?: string; urut?: string; arah?: string }>
}) {
  const { nomor: raw } = await params
  const sp = await searchParams
  const angka = Number(raw)
  if (!NOMOR_LAPORAN.includes(angka as NomorLaporan)) notFound()
  const nomor = angka as NomorLaporan

  const allowed = await withModuleGuard('safari', 'read', async () => true)
  if (allowed === null) {
    return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  }

  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />

  const pengelola = bisaIsiPanitiaManaPun(session.user.role)
  const { semuaPanitia, rows, total, halaman, ukuran, akunPanitiaId } = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    async (db) => {
      const akun = pengelola ? null : await findAkunByEmail(session.user.email, db)
      const [semua, daftar] = await Promise.all([
        listPanitiaSafari(db),
        listLaporanBerpaginasi(
          nomor,
          {
            halaman: Number(sp.halaman) || 1,
            ukuran: Number(sp.ukuran) || 20,
            cari: sp.cari,
            status: sp.status,
            urut: sp.urut,
            arah: sp.arah === 'asc' ? 'asc' : 'desc',
          },
          db,
        ),
      ])
      return { semuaPanitia: semua, rows: daftar.rows, total: daftar.total, halaman: daftar.halaman, ukuran: daftar.ukuran, akunPanitiaId: akun?.panitiaSafariDaerahId ?? null }
    },
  )
  const panitia = pengelola
    ? semuaPanitia
    : akunPanitiaId
      ? semuaPanitia.filter((item) => item.id === akunPanitiaId)
      : []
  if (panitia.length === 0) {
    return (
      <EmptyState
        title="Belum ada panitia yang dipetakan"
        description="Akun Anda belum dihubungkan ke Panitia Safari Daerah. Hubungi Owner di halaman Pemetaan Akun."
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title={LAPORAN_JUDUL[nomor]} description="Isian per butir laporan panitia daerah." />
      <Link href="/dashboard/fresh/laporan" className="text-sm underline">Kembali ke daftar laporan</Link>

      <section className="max-w-3xl space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">Isi Laporan</h2>
        <LaporanForm
          action={saveLaporanAction.bind(null, nomor)}
          fields={LAPORAN_FIELDS[nomor]}
          panitia={panitia}
          nomor={nomor}
          periode={rows.length > 0 ? rows[0].periode : undefined}
        />
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Laporan tersimpan</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada laporan" />
        ) : (
          <LaporanTable
            rows={rows}
            fields={LAPORAN_FIELDS[nomor]}
            nomor={nomor}
            total={total}
            halaman={halaman}
            ukuran={ukuran}
            cari={sp.cari ?? ''}
            status={sp.status ?? ''}
            urut={sp.urut ?? 'updatedAt'}
            arah={sp.arah === 'asc' ? 'asc' : 'desc'}
          />
        )}
      </section>
    </div>
  )
}
