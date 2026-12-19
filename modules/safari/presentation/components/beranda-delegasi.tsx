import Link from 'next/link'
import { runWithSessionTenant } from '@/lib/auth'
import type { LIMSession } from '@/types/auth'
import { FormSection } from '@/components/forms/form-section'
import { Separator } from '@/components/ui/separator'
import { getBerandaDelegasiPage } from '@/modules/safari/presentation/queries/get-beranda-safari.query'
import type { BerandaActor } from '@/modules/safari/application/get-beranda'

const formatHari = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', timeZone: 'UTC' })

export async function BerandaDelegasi({ actor, session, gregorian }: { actor: BerandaActor; session: LIMSession; gregorian: string }) {
  const data = await runWithSessionTenant(session, () => getBerandaDelegasiPage(actor))
  const semuaBelum = data.tujuhHari.every((h) => !h.sudah)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Beranda</h1>
        <p className="text-sm text-muted-foreground">{gregorian}</p>
      </div>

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
            {semuaBelum && <p className="text-sm text-muted-foreground">Belum ada jurnal minggu ini. Isi jurnal hari ini untuk memulai.</p>}
            <Link
              href="/dashboard/safari/jurnal"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              Isi jurnal hari ini
            </Link>
          </div>
        )}
      </FormSection>

      <Separator />

      <FormSection title="7 hari terakhir">
        <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          {data.tujuhHari.map((h) => (
            <li key={h.tanggal.toISOString()} className="rounded-md border px-3 py-2">
              <span className="block font-medium">{formatHari.format(h.tanggal)}</span>
              <span className={h.sudah ? 'text-success' : 'text-muted-foreground'}>{h.sudah ? 'Sudah mengisi' : 'Belum mengisi'}</span>
            </li>
          ))}
        </ul>
      </FormSection>

      <Separator />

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
    </div>
  )
}
