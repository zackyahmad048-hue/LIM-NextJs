// app/(public)/page.tsx
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { PrayerTimeBar } from '@/components/widgets/prayer-time-bar'
import { UnitLogoMarquee } from '@/components/widgets/unit-logo-marquee'
import { SectionReveal, SectionRevealItem } from '@/components/motion/section-reveal'
import { listPublishedArticles } from '@/modules/cms/presentation/queries/list-articles.query'

// Layanan yang bisa dipakai tanpa akun — setiap rute di bawah ini adalah halaman publik yang nyata.
// Jadwal shalat sudah ada di hero, jadi tidak duplikat di sini.
const publicServices = [
  {
    href: '/verifikasi',
    title: 'Verifikasi Surat',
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

  const sectionClassName = 'mx-auto w-full max-w-5xl px-5 py-8 sm:px-6 lg:px-8 lg:py-12'

  if (articles.length === 0) {
    return (
      <SectionReveal aria-labelledby="artikel-title" className={sectionClassName}>
        <SectionRevealItem>
          <h2 id="artikel-title" className="text-[clamp(1.375rem,1.2rem+0.75vw,1.875rem)] leading-[1.2] font-semibold tracking-tight text-balance text-primary-text">
            Artikel terbaru
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">Belum ada artikel yang dipublikasikan.</p>
        </SectionRevealItem>
      </SectionReveal>
    )
  }

  return (
    <SectionReveal
      aria-labelledby="artikel-title"
      className={sectionClassName}
    >
      <SectionRevealItem className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="artikel-title" className="text-[clamp(1.375rem,1.2rem+0.75vw,1.875rem)] leading-[1.2] font-semibold tracking-tight text-balance text-primary-text">
          Artikel terbaru
        </h2>
        <Link
          href="/artikel"
          className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Semua artikel
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </SectionRevealItem>
      <SectionRevealItem className="mt-6 sm:mt-8">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const tanggal = new Date(article.publishedAt ?? article.createdAt)
            return (
              <li key={article.id} className="flex h-full flex-col">
                <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[transform,box-shadow,border-color,opacity] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_45%,transparent)] motion-reduce:hover:translate-y-0">
                  <time dateTime={tanggal.toISOString()} className="text-sm font-medium text-primary-text">
                    {tanggal.toLocaleDateString('id-ID', { dateStyle: 'long' })}
                  </time>
                  <h3 className="mt-3 flex-1 text-lg leading-snug font-semibold tracking-[-0.01em] text-balance">
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring/50 group-hover:text-primary-text"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  {article.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
                  )}
                </article>
              </li>
            )
          })}
        </ul>
      </SectionRevealItem>
    </SectionReveal>
  )
}

function LatestArticlesSkeleton() {
  return (
    <div aria-hidden className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="h-7 w-40 animate-pulse rounded bg-muted" />
        <div className="h-5 w-28 animate-pulse rounded bg-muted" />
      </div>
      <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border p-6">
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-5 w-11/12 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* Hero — judul + deskripsi + CTA, jadwal shalat di bawah */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-primary/10 via-primary/5 to-transparent"
        />
      <SectionReveal
        trigger="load"
        aria-labelledby="hero-title"
        className="relative mx-auto grid w-full max-w-5xl gap-10 px-5 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-12 lg:px-8 lg:pt-14 lg:pb-20"
      >
          <div className="min-w-0">
            <SectionRevealItem>
              <h1
                id="hero-title"
                className="text-[clamp(2.5rem,1.65rem+3.4vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance text-foreground"
              >
                <span className="block text-foreground/80">Portal Resmi</span>
                <span className="block text-primary-text">Lembaga Ittihadul Muballighin</span>
              </h1>
            </SectionRevealItem>
            <SectionRevealItem>
              <p className="mt-5 max-w-xl text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] leading-relaxed text-muted-foreground sm:mt-6">
                Jadwal shalat harian, pemeriksaan surat resmi lewat kode QR, dan kabar terbaru dari pengurus LIM
                Pondok Pesantren Lirboyo.
              </p>
            </SectionRevealItem>
            <SectionRevealItem className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/falak"
                className={cn(buttonVariants({ size: 'lg' }), 'h-12 w-full rounded-full px-7 sm:w-auto')}
              >
                Lihat Jadwal Shalat
              </Link>
              <Link
                href="/verifikasi"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-12 w-full rounded-full border-primary/20 bg-primary/10 px-7 text-primary-text hover:bg-primary/15 hover:text-primary-text sm:w-auto dark:border-primary/40 dark:bg-primary/20 dark:hover:bg-primary/30',
                )}
              >
                Periksa Surat
              </Link>
            </SectionRevealItem>
          </div>
          <SectionRevealItem className="flex justify-center lg:justify-end">
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-none">
              <PrayerTimeBar varian="hero" />
            </div>
          </SectionRevealItem>
        </SectionReveal>
      </div>

      {/* Layanan publik */}
      <SectionReveal
        aria-labelledby="akses-cepat-title"
        className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <SectionRevealItem className="mx-auto w-full max-w-xl text-center">
          <h2
            id="akses-cepat-title"
            className="text-[clamp(1.375rem,1.2rem+0.75vw,1.875rem)] leading-[1.2] font-semibold tracking-tight text-balance text-primary-text"
          >
            Akses cepat tanpa akun
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">Tidak perlu akun untuk layanan berikut.</p>
        </SectionRevealItem>
        <ul className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10">
          {publicServices.map((service) => (
            <SectionRevealItem as="li" key={service.href} className="h-full">
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 outline-none transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-26px_color-mix(in_oklab,var(--primary)_40%,transparent)] focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground transition-colors duration-300 group-hover:text-primary-text">
                    {service.title}
                  </h3>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-primary/10 group-hover:text-primary-text motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </Link>
            </SectionRevealItem>
          ))}
        </ul>
      </SectionReveal>

      {/* Unit & program LIM — pita logo berjalan */}
      <SectionReveal aria-label="Unit dan program LIM">
        <SectionRevealItem>
          <UnitLogoMarquee />
        </SectionRevealItem>
      </SectionReveal>

      <Suspense fallback={<LatestArticlesSkeleton />}>
        <LatestArticles />
      </Suspense>
    </>
  )
}
