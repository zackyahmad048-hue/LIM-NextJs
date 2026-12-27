// app/(public)/page.tsx
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowUpRight, FileCheck, Newspaper, Send } from 'lucide-react'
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
    icon: FileCheck,
  },
  {
    href: '/artikel',
    title: 'Artikel',
    description: 'Tulisan dan pengumuman dari LIM yang sudah dipublikasikan.',
    icon: Newspaper,
  },
  {
    href: '/permohonan-guru-bantu',
    title: 'Permohonan guru bantu',
    description: 'Formulir bagi lembaga pendidikan yang ingin mengajukan guru bantu Wajib Khidmah.',
    icon: Send,
  },
] as const

async function LatestArticles() {
  const articles = await listPublishedArticles(3)

  if (articles.length === 0) {
    return null
  }

  return (
    <SectionReveal
      aria-labelledby="artikel-title"
      className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-32"
    >
      <SectionRevealItem className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="artikel-title" className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
          Artikel terbaru
        </h2>
        <Link
          href="/artikel"
          className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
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
    <div aria-hidden className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-32">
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
      {/* Hero — latar oranye lembut dari dua sudut, jadwal shalat sebagai isi utama di kanan */}
      <div className="relative -mt-24 overflow-hidden sm:-mt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_100%_0%,oklch(0.705_0.213_47.604/0.12),transparent_62%),radial-gradient(ellipse_55%_60%_at_0%_100%,oklch(0.705_0.213_47.604/0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_70%_75%_at_100%_0%,oklch(0.705_0.213_47.604/0.06),transparent_62%),radial-gradient(ellipse_55%_60%_at_0%_100%,oklch(0.705_0.213_47.604/0.05),transparent_60%)] hero-bg"
        />
        <SectionReveal
          trigger="load"
          aria-labelledby="hero-title"
          className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-36 pb-20 sm:px-6 sm:pt-44 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:gap-16 lg:px-8 lg:pt-52 lg:pb-32"
        >
          <div className="min-w-0">
            <SectionRevealItem>
              <h1
                id="hero-title"
                className="text-[2rem] leading-[1.15] sm:text-[clamp(2.5rem,6.5vw,4.5rem)] sm:leading-[1.05] font-semibold tracking-tight text-balance"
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
            <SectionRevealItem>
              <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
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
                    'h-12 rounded-full border-primary/40 px-7 text-primary-text hover:bg-primary/5 hover:text-primary-text',
                  )}
                >
                  Periksa Surat
                </Link>
              </div>
            </SectionRevealItem>
          </div>
          <SectionRevealItem className="flex w-full lg:justify-end">
            <div className="w-full lg:max-w-sm">
              <PrayerTimeBar varian="hero" />
            </div>
          </SectionRevealItem>
        </SectionReveal>
        {/* Pemisah halus ke section berikutnya (tanpa animasi, tidak mempengaruhi LCP/CLS) */}
        <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-background/90 to-transparent pointer-events-none" aria-hidden />
      </div>

      {/* Layanan publik */}
      <SectionReveal
        aria-labelledby="akses-cepat-title"
        className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <SectionRevealItem className="w-full">
          <h2
            id="akses-cepat-title"
            className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl"
          >
            Akses cepat tanpa akun
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:mt-4 sm:text-lg">Tidak perlu akun untuk layanan berikut.</p>
        </SectionRevealItem>
        <ul className="mt-14 grid gap-5 sm:grid-cols-3 lg:mt-20">
          {publicServices.map((service) => (
            <SectionRevealItem as="li" key={service.href}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card px-6 py-6 outline-none transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 group-hover:shadow-[0_20px_44px_-26px_var(--primary)/0.45] focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-start gap-3">
                  <span className="flex shrink-0 size-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-[transform,background-color,color] duration-300 group-hover:scale-105 group-hover:bg-primary/15 group-hover:text-primary-text motion-reduce:group-hover:scale-100">
                    <service.icon aria-hidden className="size-4" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground sm:text-lg transition-colors duration-300 group-hover:text-primary-text">
                    {service.title}
                  </h3>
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
