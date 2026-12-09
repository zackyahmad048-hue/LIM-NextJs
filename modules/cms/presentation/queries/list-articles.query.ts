import { cacheLife, cacheTag } from 'next/cache'
import { listArticlesPublic, listCategories } from '@/modules/cms/application/cms-operations'
import type { ArticleStatus } from '@/generated/client'

// Kolom content (Text) tidak pernah dikirim ke daftar — hanya ke halaman detail artikel.
export async function listArticles(filter?: { status?: string; categoryId?: string; take?: number }) {
  return listArticlesPublic({ ...filter, categoryId: filter?.categoryId, take: filter?.take, status: filter?.status as ArticleStatus | undefined })
}

// Publik: di-cache lintas pengunjung (Cache Components) dan diinvalidasi lewat tag 'articles'
// oleh Server Action CMS (create/publish).
export async function listPublishedArticles(take?: number) {
  'use cache'
  cacheLife('hours')
  cacheTag('articles')
  try {
    return await listArticles({ status: 'PUBLISHED', take })
  } catch (error) {
    // Handle build-time Neon permission issue
    console.warn('[listPublishedArticles] DB error, returning empty:', error)
    return []
  }
}

export async function listArticleCategories() {
  return listCategories()
}
