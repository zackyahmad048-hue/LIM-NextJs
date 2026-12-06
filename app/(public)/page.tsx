// app/(public)/page.tsx
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { PrayerTimeBar } from '@/components/widgets/prayer-time-bar'
import { Stagger, StaggerItem } from '@/components/motion/stagger'
import { AnimatedText } from '@/components/motion/animated-text'
import { listPublishedArticles } from '@/modules/cms/presentation/queries/list-articles.query'

// Layanan yang bisa dipakai tanpa akun — setiap rute di bawah ini adalah halaman publik yang nyata.
// Jadwal shalat sudah ada di hero, jadi tidak duplikat di sini.
const publicServices = [
  {
    href: '/verifikasi',
    title: 'Verifikasi surat',
    description: 'Masukkan kode pada QR di lembar surat untuk melihat nomor, perihal, pengirim, dan status surat.',
  },
  {
    href: '/artikel',
    title: 'Artikel',
    description: 'Tulisan dan pengumuman dari LIM yang sudah dipublikasikan.',
  },
  {
    href: '/permohonan-guru-bantu',
    title: 'Permohonan guru bantu',
    description: 'Formulir bagi lembaga pendidikan yang ingin mengajukan guru bantu Wajib Khidmah.',
  },
] as const

async function LatestArticles() {
  const articles = await listPublishedArticles(3)

  if (articles.length === 0) {
    return <p className="text-sm text-muted-foreground">Belum ada artikel yang dipublikasikan.</p>
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => {
        const tanggal = new Date(article.publishedAt ?? article.createdAt)
        return (
          <li key={article.id} className="flex flex-col h-full">
            <article className="flex flex-col h-full border border-border rounded-2xl bg-card p-5 transition-shadow hover:shadow-sm">
              <time dateTime={tanggal.toISOString()} className="text-sm text-muted-foreground">
                {tanggal.toLocaleDateString('id-ID', { dateStyle: 'long' })}
              </time>
              <h3 className="mt-2 text-lg leading-snug font-semibold text-balance flex-1">
                <Link
                  href={`/artikel/${article.slug}`}
                  className="underline-offset-4 outline-none hover:underline focus-visible:underline"
                >
                  {article.title}
                </Link>
              </h3>
              {article.excerpt && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
              )}
            </article>
          </li>
        )
      })}
    </ul>
  )
}

function LatestArticlesSkeleton() {
  return (
    <div aria-hidden className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          <div className="h-5 w-11/12 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* Hero: jadwal shalat adalah isi utama, bukan hiasan di samping slogan */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_100%_0%,oklch(0.553_0.195_38.402/0.08),transparent_55%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_100%_0%,oklch(0.705_0.213_47.604/0.12),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_100%,oklch(0.553_0.195_38.402/0.04),transparent_50%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_0%_100%,oklch(0.705_0.213_47.604/0.06),transparent_50%)]" />

        <Stagger className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-8 lg:py-24 xl:py-28">
          <div className="min-w-0">
            <StaggerItem>
              <h1 className="max-w-xl text-left text-[clamp(2.5rem,7vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-balance text-primary">
                <AnimatedText
                  text="Portal resmi Lembaga Ittihadul Muballighin"
                  direction="bottom"
                  delay={500}
                  stepDuration={0.6}
                />
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Jadwal shalat harian, pemeriksaan surat resmi lewat kode QR, dan kabar terbaru dari pengurus LIM
                Pondok Pesantren Lirboyo.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link href="/falak" className={buttonVariants({ size: 'lg' })}>
                  Lihat jadwal lengkap
                </Link>
                <Link href="/verifikasi" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                  Periksa surat
                </Link>
              </div>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-8 text-sm text-muted-foreground">
                Pengurus LIM?{' '}
                <Link href="/login" className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary">
                  Masuk ke dashboard
                </Link>
              </p>
            </StaggerItem>
          </div>
          <StaggerItem className="flex w-full justify-center lg:justify-end">
            <div className="w-full max-w-sm lg:max-w-md">
              <PrayerTimeBar />
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      {/* Layanan publik */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Akses cepat tanpa akun
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">Tidak perlu akun untuk layanan berikut.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {publicServices.map((service) => (
            <li key={service.href}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 outline-none transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 focus-visible:ring-2 focus-visible:ring-ring/40 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
                    <ArrowUpRight aria-hidden className="size-5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Artikel terbaru — data nyata dari CMS */}
      <section className="bg-muted/30 dark:bg-muted/10">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">Artikel terbaru</h2>
            <Link href="/artikel" className="text-sm font-medium underline underline-offset-4 hover:text-primary">
              Semua artikel
            </Link>
          </div>
          <div className="mt-10 sm:mt-12">
            <Suspense fallback={<LatestArticlesSkeleton />}>
              <LatestArticles />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  )
}
