// modules/safari/presentation/queries/list-jurnal-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { listJurnal } from '@/modules/safari/application/jurnal-safari'
import {
  rentangRamadanTerdekat,
  tanggalJurnalRamadan,
} from '@/modules/safari/domain/ramadan-validation'

const repo = new PrismaJurnalSafariRepository()

export const JURNAL_PAGE_LIMIT = 50

export interface JurnalFilterInput {
  dari?: string
  sampai?: string
  delegasi?: string
  panitia?: string
  page?: string
}

/**
 * Kunci URL yang bukan bagian filter tapi harus ikut dibawa tautan di halaman
 * jurnal: tab yang sedang tampil, dan id jurnal yang dibuka (detail / perbaiki).
 */
export interface JurnalKunciTambahan {
  tab?: string
  edit?: string
  jurnal?: string
}

export interface JurnalFilter {
  dari?: Date
  sampai?: Date
  delegasiId?: string
  panitiaSafariDaerahId?: string
  page: number
  limit: number
}

/** Tanggal yyyy-mm-dd (WIB) -> tengah malam UTC; format lain diabaikan. */
function parseTanggal(value?: string): Date | undefined {
  if (!value) return undefined
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!m) return undefined
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
  return Number.isNaN(date.getTime()) ? undefined : date
}

export function parseFilterJurnal(input: JurnalFilterInput): JurnalFilter {
  const page = Math.max(1, Number.parseInt(input.page ?? '1', 10) || 1)
  return {
    dari: parseTanggal(input.dari),
    sampai: parseTanggal(input.sampai),
    delegasiId: input.delegasi?.trim() || undefined,
    panitiaSafariDaerahId: input.panitia?.trim() || undefined,
    page,
    limit: JURNAL_PAGE_LIMIT,
  }
}

/**
 * Rentang roster: kolom roster adalah tanggal jurnal yang sah (rentang Ramadan
 * terdekat dari acuan filter), dipotong dengan filter tanggal bila ada.
 */
export function rentangRoster(dari?: Date, sampai?: Date): { dari: Date; sampai: Date; tanggal: Date[] } {
  const ramadan = rentangRamadanTerdekat(dari ?? sampai ?? new Date())
  if (!ramadan) {
    const fallback = dari ?? sampai ?? new Date()
    return { dari: fallback, sampai: fallback, tanggal: [fallback] }
  }
  const mulai = dari && dari > ramadan.mulaiMasehi ? dari : ramadan.mulaiMasehi
  const akhir = sampai && sampai < ramadan.akhirMasehi ? sampai : ramadan.akhirMasehi
  const tanggal = tanggalJurnalRamadan({ mulaiMasehi: mulai, akhirMasehi: akhir })
  return { dari: mulai, sampai: akhir, tanggal }
}

/** Link paginasi/filter: parameter lama dipertahankan, yang ditimpa diganti. */
export function queryStringJurnal(
  params: JurnalFilterInput & JurnalKunciTambahan,
  override: Partial<JurnalFilterInput & JurnalKunciTambahan> = {},
): string {
  const merged = { ...params, ...override }
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(merged)) {
    if (value) search.set(key, value)
  }
  return search.toString()
}

export async function listJurnalSafari(filter: JurnalFilter) {
  return listJurnal(repo, filter)
}
