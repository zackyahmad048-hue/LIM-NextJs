import { listPenugasanPesantrenSimple } from '@/modules/pesantren-ramadan/application/pesantren-operations'

export async function listPenugasanPesantren() {
  return listPenugasanPesantrenSimple()
}