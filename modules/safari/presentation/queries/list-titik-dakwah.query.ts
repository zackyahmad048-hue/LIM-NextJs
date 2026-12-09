// modules/safari/presentation/queries/list-titik-dakwah.query.ts
import { listAllTitikDakwahPublic } from '@/modules/safari/application/safari-operations'

export async function listTitikDakwah(filter?: { provinsi?: string; kabupaten?: string; titikMukimId?: string }) {
  return listAllTitikDakwahPublic(filter)
}