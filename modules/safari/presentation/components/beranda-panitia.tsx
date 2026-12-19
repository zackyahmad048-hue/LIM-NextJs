import Link from 'next/link'
import { runWithSessionTenant } from '@/lib/auth'
import type { LIMSession } from '@/types/auth'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { getBerandaPanitiaPage } from '@/modules/safari/presentation/queries/get-beranda-safari.query'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'

const labelStatusLaporan: Record<string, string> = {
  belum: 'Belum ada',
  draf: 'Draf',
  terkirim: 'Terkirim',
}

export async function BerandaPanitia({ actor, session, gregorian }: { actor: BerandaActor; session: LIMSession; gregorian: string }) {
  const data = await runWithSessionTenant(session, () => getBerandaPanitiaPage(actor))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Beranda</h1>
        <p className="text-sm text-muted-foreground">{gregorian}</p>
      </div>

      <FormSection title="Delegasi hari ini">
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-md border px-3 py-2">
            <dt className="text-muted-foreground">Delegasi aktif</dt>
            <dd className="text-lg font-semibold">{data.delegasiAktif} orang</dd>
          </div>
          <div className="rounded-md border px-3 py-2">
            <dt className="text-muted-foreground">Sudah mengisi hari ini</dt>
            <dd className="text-lg font-semibold">
              {data.sudahMengisiHariIni} dari {data.delegasiAktif} orang
            </dd>
          </div>
        </dl>
      </FormSection>

      <Separator />

      <FormSection title="Belum mengisi hari ini">
        {data.delegasiAktif === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Belum ada delegasi aktif di panitia Anda.</p>
            <Link
              href="/dashboard/safari/delegasi"
              className="inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm hover:bg-muted"
            >
              Tambah delegasi
            </Link>
          </div>
        ) : data.belumMengisi.length === 0 ? (
          <p className="text-sm text-muted-foreground">Semua delegasi panitia Anda sudah mengisi hari ini.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {data.belumMengisi.map((b) => (
              <li key={b.delegasiId} className="rounded-md border px-3 py-2">
                {b.namaLengkap}
              </li>
            ))}
          </ul>
        )}
      </FormSection>

      <Separator />

      <FormSection title="Laporan I–V">
        <ul className="space-y-2 text-sm">
          {data.laporan.map((l) => (
            <li key={l.jenis} className="flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2">
              <span>
                Laporan {l.jenis}: <span className="font-medium">{labelStatusLaporan[l.status]}</span>
              </span>
              <Link
                href="/dashboard/safari/laporan"
                className="inline-flex min-h-11 items-center rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
              >
                {l.status === 'terkirim' ? 'Lihat laporan' : l.status === 'draf' ? 'Lanjutkan laporan' : 'Isi laporan'}
              </Link>
            </li>
          ))}
        </ul>
      </FormSection>
    </div>
  )
}
