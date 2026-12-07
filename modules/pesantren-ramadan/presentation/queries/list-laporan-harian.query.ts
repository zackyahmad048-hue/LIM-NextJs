import {
  listLaporanHarianPengajarSimple,
  listLaporanHarianKoordinatorSimple,
  listUmpanBalikPusatSimple,
  listUmpanBalikPesertaSimple,
} from '@/modules/pesantren-ramadan/application/pesantren-operations'

export async function listLaporanHarianPengajar(penugasanId?: string) {
  return listLaporanHarianPengajarSimple(penugasanId)
}
export async function listLaporanHarianKoordinator(penugasanId?: string) {
  return listLaporanHarianKoordinatorSimple(penugasanId)
}
export async function listUmpanBalikPusat(penugasanId?: string) {
  return listUmpanBalikPusatSimple(penugasanId)
}
export async function listUmpanBalikPeserta(penugasanId?: string) {
  return listUmpanBalikPesertaSimple(penugasanId)
}