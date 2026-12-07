// modules/pesantren-ramadan/presentation/queries/list-sekolah-mitra.query.ts
import { listSekolahMitraSimple, listBankMateriSimple } from '@/modules/pesantren-ramadan/application/pesantren-operations'
import type { JenjangSekolah } from '@/generated/client'

export async function listSekolahMitra() {
  return listSekolahMitraSimple()
}

export async function listBankMateri(targetJenjang?: string) {
  return listBankMateriSimple(targetJenjang as JenjangSekolah | undefined)
}