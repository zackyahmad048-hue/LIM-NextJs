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

  const sectionClassName = 'mx-auto w-full max-w-4xl px-5 py-14 sm:px-6 lg:px-8 lg:py-24'

  if (articles.length === 0) {
    return (
      <SectionReveal aria-labelledby="artikel-title" className={sectionClassName}>
        <SectionRevealItem>
          <h2 id="artikel-title" className="text-2xl font-semibold tracking-tight text-balance text-primary-text sm:text-3xl">
            Artikel terbaru
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">Belum ada artikel yang dipublikasikan.</p>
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
        <h2 id="artikel-title" className="text-2xl font-semibold tracking-tight text-balance text-primary-text sm:text-3xl">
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
                <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[transform,box-shadow,border-color,opacity] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_18px_40px_-24px_oklch(0.553_0.195_38.402/0.45)] motion-reduce:hover:translate-y-0">
                  <time dateTime={tanggal.toISOString()} className="text-sm font-medium tracking-wide text-primary-text uppercase">
                    {tanggal.toLocaleDateString('id-ID', { dateStyle: 'long' })}
                  </time>
                  <h3 className="mt-3 flex-1 text-base leading-snug sm:text-lg font-semibold text-balance">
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
    <div aria-hidden className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border p-6">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent"
        />
      <SectionReveal
        trigger="load"
        aria-labelledby="hero-title"
        className="relative mx-auto flex max-w-4xl flex-col gap-10 px-5 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-center lg:gap-12 lg:px-8 lg:pb-16"
      >
          <div className="min-w-0">
            <SectionRevealItem>
              <h1
                id="hero-title"
                className="text-3xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl"
              >
                <span className="block text-foreground/75">Portal Resmi</span>
                <span className="block text-primary-text">Lembaga Ittihadul Muballighin</span>
              </h1>
            </SectionRevealItem>
            <SectionRevealItem>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:mt-8 sm:text-lg sm:leading-8">
                Jadwal shalat harian, pemeriksaan surat resmi lewat kode QR, dan kabar terbaru dari pengurus LIM
                Pondok Pesantren Lirboyo.
              </p>
            </SectionRevealItem>
            <SectionRevealItem className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/falak"
                className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-8')}
              >
                Lihat Jadwal Shalat
              </Link>
              <Link
                href="/verifikasi"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-12 rounded-full border-transparent bg-primary/10 px-7 text-primary-text hover:bg-primary/15 hover:text-primary-text',
                )}
              >
                Periksa Surat
              </Link>
            </SectionRevealItem>
          </div>
          <SectionRevealItem className="order-2 lg:order-1">
            <div className="w-full max-w-xs sm:max-w-sm">
              <PrayerTimeBar varian="hero" />
            </div>
          </SectionRevealItem>
        </SectionReveal>
      </div>

      {/* Layanan publik */}
      <SectionReveal
        aria-labelledby="akses-cepat-title"
        className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionRevealItem className="mx-auto w-full max-w-xl text-center">
          <h2
            id="akses-cepat-title"
            className="text-2xl font-semibold tracking-tight text-balance text-primary-text sm:text-3xl"
          >
            Akses cepat tanpa akun
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:mt-4 sm:text-lg">Tidak perlu akun untuk layanan berikut.</p>
        </SectionRevealItem>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:mt-12">
          {publicServices.map((service, index) => (
            <SectionRevealItem
              as="li"
              key={service.href}
              className={index === publicServices.length - 1 ? 'sm:col-span-2 lg:col-span-1' : undefined}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 outline-none transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 group-hover:shadow-[0_20px_44px_-26px_var(--primary)/0.45] focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <h3 className="text-base font-semibold text-foreground sm:text-lg transition-colors duration-300 group-hover:text-primary-text">
                    {service.title}
                  </h3>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-primary/10 group-hover:text-primary-text motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p>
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
