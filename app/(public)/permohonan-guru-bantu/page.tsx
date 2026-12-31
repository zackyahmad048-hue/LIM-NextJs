import type { Metadata } from 'next'
import { Reveal } from '@/components/motion/reveal'
import { RevealUp } from '@/components/motion/reveal-up'
import { MOTION } from '@/components/motion/motion-tokens'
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
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <header className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-12">
        <div>
          <RevealUp>
            <p className="text-sm font-medium text-muted-foreground">Wajib Khidmah</p>
          </RevealUp>
          <RevealUp delay={MOTION.staggerChildren}>
            <h1 className="mt-2 max-w-xl text-[clamp(2rem,1.6rem+1.7vw,3rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              Permohonan guru bantu
            </h1>
          </RevealUp>
          <RevealUp delay={MOTION.staggerChildren * 2}>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Untuk lembaga pendidikan yang ingin mendapat guru bantu dari LIM Pondok Pesantren Lirboyo. Tidak perlu
              akun: isi formulir ini sekali, lalu tim pusat akan meninjaunya.
            </p>
          </RevealUp>
        </div>
        <Reveal delay={MOTION.staggerChildren}>
          <aside aria-labelledby="persiapan-judul" className="rounded-2xl border border-border bg-muted/40 p-6">
            <h2 id="persiapan-judul" className="text-base font-semibold">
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
        </Reveal>
      </header>

      <Reveal>
        <div className="py-8 lg:py-12">
          <PermohonanForm />
        </div>
      </Reveal>
    </div>
  )
}
