import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession } from '@/lib/auth'
import { listPanitiaSafari } from '@/modules/fresh-start/application/laporan-service'
import { listDelegasi } from '@/modules/fresh-start/application/jurnal-service'
import { simpanAkunAction } from '@/modules/fresh-start/presentation/actions/simpan-akun.action'
import { AkunForm } from '@/modules/fresh-start/presentation/components/akun-form'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

export default async function FreshAkunBaruPage() {
  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />
  if (session.user.role !== 'OWNER') {
    return <EmptyState title="Tidak ada akses" description="Hanya Owner yang boleh memetakan akun ke panitia." />
  }

  const [panitia, delegasiRows] = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    (db) => Promise.all([listPanitiaSafari(db), listDelegasi(db)]),
  )
  const delegasi = delegasiRows.map((d) => ({
    id: d.id,
    namaDelegasi: d.namaDelegasi,
    kodeIndeks: d.panitiaSafariDaerah.kodeIndeks,
  }))

  return (
    <div className="space-y-6">
      <PageHeader title="Buat Akun" description="Owner memetakan email user ke Panitia Safari Daerah atau profil delegasi." />
      <Link href="/dashboard/fresh/akun" className="text-sm underline">Kembali ke pemetaan akun</Link>

      <section className="max-w-3xl space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">Tambah / ubah akun</h2>
        <AkunForm action={simpanAkunAction} panitia={panitia} delegasi={delegasi} />
      </section>
    </div>
  )
}
