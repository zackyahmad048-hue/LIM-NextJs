// modules/safari/presentation/queries/list-titik-safari.query.ts
import { listAllTitikSafariPublic } from '@/modules/safari/application/safari-operations'

export async function listTitikSafari(filter?: { provinsi?: string; kabupaten?: string }) {
  return listAllTitikSafariPublic(filter)
}
