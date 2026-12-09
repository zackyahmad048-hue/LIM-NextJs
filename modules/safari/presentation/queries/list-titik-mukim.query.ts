// modules/safari/presentation/queries/list-titik-mukim.query.ts
import { listAllTitikMukimPublic } from '@/modules/safari/application/safari-operations'

export async function listTitikMukim(filter?: { provinsi?: string; kabupaten?: string }) {
  return listAllTitikMukimPublic(filter)
}