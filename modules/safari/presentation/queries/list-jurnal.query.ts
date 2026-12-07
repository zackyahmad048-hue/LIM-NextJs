// modules/safari/presentation/queries/list-jurnal.query.ts
import { listAllJurnalPublic, listAllApprovalPublic } from '@/modules/safari/application/safari-operations'

export async function listAllJurnal() {
  return listAllJurnalPublic()
}

export async function listAllApproval() {
  return listAllApprovalPublic()
}
