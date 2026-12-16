// modules/safari/presentation/queries/list-jurnal.query.ts
import { listAllJurnalPublic } from '@/modules/safari/application/safari-operations'

export async function listAllJurnal() {
  return listAllJurnalPublic()
}
