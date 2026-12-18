// modules/safari/presentation/queries/list-delegasi-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { z } from 'zod'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { listDelegasiSafari } from '@/modules/safari/application/delegasi-safari'

const repo = new PrismaDelegasiRepository()

export const DELEGASI_PER_HALAMAN = 20

const teksFilter = z.string().trim().max(100).optional().transform((v) => v || undefined)

const filterDelegasiSchema = z.object({
  q: teksFilter,
  panitia: teksFilter,
  jenisPondok: z.enum(['INDUK', 'UNIT']).optional(),
  status: z.enum(['aktif', 'nonaktif', 'semua']).optional(),
  page: z.coerce.number().int().min(1).optional(),
})

export interface DelegasiListFilter {
  q?: string
  panitia?: string
  jenisPondok?: 'INDUK' | 'UNIT'
  status: 'aktif' | 'nonaktif' | 'semua'
  page: number
}

const DEFAULT_FILTER: DelegasiListFilter = { status: 'semua', page: 1 }

/** Nilai searchParams tidak valid diabaikan (default), bukan melempar error. */
export function parseFilterDelegasi(
  params: Record<string, string | string[] | undefined> = {},
): DelegasiListFilter {
  const parsed = filterDelegasiSchema.safeParse(params)
  if (!parsed.success) return DEFAULT_FILTER
  const d = parsed.data
  return {
    q: d.q,
    panitia: d.panitia,
    jenisPondok: d.jenisPondok,
    status: d.status ?? 'semua',
    page: d.page ?? 1,
  }
}

/** Link filter/paginasi: parameter lain dipertahankan, yang ditimpa diganti. */
export function queryStringFilterDelegasi(
  filter: Partial<DelegasiListFilter>,
  override: Partial<DelegasiListFilter> = {},
): string {
  const merged = { ...filter, ...override }
  const search = new URLSearchParams()
  if (merged.q) search.set('q', merged.q)
  if (merged.panitia) search.set('panitia', merged.panitia)
  if (merged.jenisPondok) search.set('jenisPondok', merged.jenisPondok)
  if (merged.status && merged.status !== 'semua') search.set('status', merged.status)
  if (merged.page && merged.page > 1) search.set('page', String(merged.page))
  return search.toString()
}

export async function listDelegasiSafariPage(filter: {
  q?: string
  panitia?: string
  jenisPondok?: 'INDUK' | 'UNIT'
  status?: 'aktif' | 'nonaktif' | 'semua'
  page?: number
  limit?: number
} = {}) {
  return listDelegasiSafari(repo, {
    q: filter.q,
    panitiaSafariDaerahId: filter.panitia,
    jenisPondok: filter.jenisPondok,
    status: filter.status ?? 'semua',
    page: filter.page ?? 1,
    limit: filter.limit ?? DELEGASI_PER_HALAMAN,
  })
}
