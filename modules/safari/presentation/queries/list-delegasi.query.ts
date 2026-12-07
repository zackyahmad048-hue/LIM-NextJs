// modules/safari/presentation/queries/list-delegasi.query.ts
import { listAllDelegasiPublic, listAllJurnalByDelegasiPublic, listAllApprovalByDelegasiPublic } from '@/modules/safari/application/safari-operations'

export async function listDelegasi(filter?: { titikId?: string; status?: string }) {
  return listAllDelegasiPublic(filter)
}

export async function listJurnalByDelegasi(delegasiId: string) {
  return listAllJurnalByDelegasiPublic(delegasiId)
}

export async function listApprovalByDelegasi(delegasiId: string) {
  return listAllApprovalByDelegasiPublic(delegasiId)
}
