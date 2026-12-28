import type { Metadata } from 'next'
import { PermohonanForm } from './permohonan-form'

export const metadata: Metadata = {
  title: 'Permohonan Guru Bantu',
  description: 'Formulir bagi lembaga pendidikan untuk mengajukan guru bantu Wajib Khidmah dari LIM Pondok Pesantren Lirboyo.',
}

// Yang perlu disiapkan sebelum mengisi — mengikuti field wajib pada PermohonanGuruBantu.
const persiapan = [
  'Alamat lengkap dan nomor telepon lembaga',
  'Nama, status, dan nomor HP pengasuh serta penanggung jawab',
  'Foto pengasuh dan foto penanggung jawab (JPG/PNG, maks. 2 MB)',
  'Jumlah pengurus dan santri, putra dan putri',
  'Dokumen permohonan dalam bentuk PDF (maks. 5 MB)',
] as const

export default function PermohonanGuruBantuPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <header className="grid gap-8 border-b border-border py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Wajib Khidmah</p>
          <h1 className="mt-2 max-w-xl text-2xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-3xl">
            Permohonan guru bantu
          </h1>
          <p className="mt-4 text-sm leading-relaxed sm:text-base text-muted-foreground">
            Untuk lembaga pendidikan yang ingin mendapat guru bantu dari LIM Pondok Pesantren Lirboyo. Tidak perlu
            akun — isi formulir ini sekali, lalu tim pusat akan meninjaunya.
          </p>
        </div>
        <aside aria-labelledby="persiapan-judul" className="rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
          <h2 id="persiapan-judul" className="text-sm font-semibold">
            Siapkan dulu
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {persiapan.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </header>

      <div className="pt-12 pb-24 sm:pb-28">
        <PermohonanForm />
      </div>
    </div>
  )
}
