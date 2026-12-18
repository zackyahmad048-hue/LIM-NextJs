// modules/safari/presentation/mode-buka.ts
// ?edit= (form ubah) dan ?detail= / ?jurnal= (dialog) tidak boleh hidup bersama
// dalam satu URL: tanpa aturan ini satu tautan rusak membuka dua keadaan sekaligus.
// Aturan: form ubah yang menang, dialog diabaikan.
export type ModeBuka = 'ubah' | 'detail' | 'tidak'

export function modeBuka(params: { edit?: string; detail?: string; jurnal?: string }): ModeBuka {
  if (params.edit) return 'ubah'
  if (params.detail || params.jurnal) return 'detail'
  return 'tidak'
}