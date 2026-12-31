import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { RevealUp } from '@/components/motion/reveal-up'
import { getPublishedArticleBySlug } from '@/modules/cms/presentation/queries/get-article-by-slug.query'

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getPublishedArticleBySlug((await params).slug)
  if (!article) notFound()
  return (
    <article>
      <RevealUp>
        <h1 className="text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-balance">{article.title}</h1>
      </RevealUp>
      {article.excerpt && (
        <RevealUp>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{article.excerpt}</p>
        </RevealUp>
      )}
      {article.publishedAt && (
        <RevealUp>
          <time
            dateTime={new Date(article.publishedAt).toISOString()}
            className="mt-4 block text-sm text-muted-foreground"
          >
            {new Date(article.publishedAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}
          </time>
        </RevealUp>
      )}
      {/* shortcut: konten dirender sebagai teks polos — saat rich text editor aktif, sanitasi DOMPurify dulu */}
      <Reveal>
        <div className="mt-10 max-w-prose border-t border-border pt-8 text-base leading-8 whitespace-pre-wrap">
          {article.content}
        </div>
      </Reveal>
    </article>
  )
}

export default function ArtikelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <RevealUp>
        <Link
          href="/artikel"
          className="mb-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline lg:min-h-0"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Semua artikel
        </Link>
      </RevealUp>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" />}>
        <Article params={params} />
      </Suspense>
    </div>
  )
}
