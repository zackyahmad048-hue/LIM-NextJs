import { cacheLife, cacheTag } from 'next/cache'
import { getArticleBySlugWithFields } from '@/modules/cms/application/cms-operations'

// Publik: hanya artikel PUBLISHED. Di-cache dan diinvalidasi lewat tag 'articles'.
export async function getPublishedArticleBySlug(slug: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('articles')

  return getArticleBySlugWithFields(slug)
}
