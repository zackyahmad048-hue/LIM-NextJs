import { listPenugasanOptions as listPenugasanOptionsApp } from '@/modules/wajib-khidmah/application/queries/penugasan-options.query'

export async function listPenugasanOptions() {
  return listPenugasanOptionsApp()
}
