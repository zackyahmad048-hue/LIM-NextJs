import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { getSession } from '@/lib/auth'
import { listPanitiaSafari } from '@/modules/fresh-start/application/laporan-service'
import { listDelegasi } from '@/modules/fresh-start/application/jurnal-service'
import { listAkun } from '@/modules/fresh-start/application/akun-service'
import { simpanAkunAction } from '@/modules/fresh-start/presentation/actions/simpan-akun.action'
import { AkunForm } from '@/modules/fresh-start/presentation/components/akun-form'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

export default async function FreshAkunPage() {
  const session = await getSession()
  if (!session) return <EmptyState title="Tidak ada akses" description="Anda harus masuk terlebih dahulu." />
  if (session.user.role !== 'OWNER') {
    return <EmptyState title="Tidak ada akses" description="Hanya Owner yang boleh memetakan akun ke panitia." />
  }

  const [akun, panitia, delegasiRows] = await runWithFreshActor(
    { email: session.user.email, role: session.user.role },
    (db) => Promise.all([listAkun(db), listPanitiaSafari(db), listDelegasi(db)]),
  )
  const delegasi = delegasiRows.map((d) => ({
    id: d.id,
    namaDelegasi: d.namaDelegasi,
    kodeIndeks: d.panitiaSafariDaerah.kodeIndeks,
  }))

  return (
    <div className="space-y-6">
      <PageHeader title="Pemetaan Akun" description="Owner memetakan email user ke Panitia Safari Daerah." />
      <div className="flex gap-4">
        <Link href="/dashboard/fresh/laporan" className="text-sm underline">Kembali ke laporan</Link>
        <Link href="/dashboard/fresh/akun/baru" className="text-sm underline">Buat akun baru</Link>
      </div>

      <section className="max-w-3xl space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">Tambah / ubah akun</h2>
        <AkunForm action={simpanAkunAction} panitia={panitia} delegasi={delegasi} />
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Akun terdaftar</h2>
        {akun.length === 0 ? (
          <EmptyState title="Belum ada akun" />
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr><th className="p-3">Nama</th><th className="p-3">Email</th><th className="p-3">User ID</th><th className="p-3">Jenis</th><th className="p-3">Panitia</th><th className="p-3">Profil Delegasi</th></tr>
              </thead>
              <tbody>
                {akun.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">{item.nama}</td>
                    <td className="p-3">{item.email}</td>
                    <td className="p-3">{item.userId ?? '-'}</td>
                    <td className="p-3">{item.jenisAkun}</td>
                    <td className="p-3">{item.panitiaSafariDaerah ? `${item.panitiaSafariDaerah.kodeIndeks} · ${item.panitiaSafariDaerah.nama}` : '-'}</td>
                    <td className="p-3">{item.delegasiSafariRamadan ? item.delegasiSafariRamadan.namaDelegasi : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
