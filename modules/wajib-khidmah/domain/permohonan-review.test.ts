import { describe, it, expect } from 'vitest'
import { reviewPermohonanSchema } from './permohonan-review.schema'
import { buildRiwayatReview } from './permohonan-review.rules'

describe('reviewPermohonanSchema', () => {
  it('accepts approve without catatan', () => {
    const r = reviewPermohonanSchema.safeParse({ permohonanId: 'p1', action: 'approve', email: 'lembaga@contoh.or.id' })
    expect(r.success).toBe(true)
  })

  it('rejects unknown action', () => {
    const r = reviewPermohonanSchema.safeParse({ permohonanId: 'p1', action: 'delete' })
    expect(r.success).toBe(false)
  })

  it('mewajibkan email lembaga saat approve (akun LEMBAGA_EKSTERNAL)', () => {
    const r = reviewPermohonanSchema.safeParse({ permohonanId: 'p1', action: 'approve' })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.error.flatten().fieldErrors).toHaveProperty('email')
  })

  it('menolak format email tidak valid saat approve', () => {
    const r = reviewPermohonanSchema.safeParse({ permohonanId: 'p1', action: 'approve', email: 'bukan-email' })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.error.flatten().fieldErrors).toHaveProperty('email')
  })

  it('tidak mewajibkan email saat reject', () => {
    const r = reviewPermohonanSchema.safeParse({ permohonanId: 'p1', action: 'reject' })
    expect(r.success).toBe(true)
  })
})

describe('buildRiwayatReview', () => {
  it('approve archives as DIPENUHI with approved count', () => {
    expect(buildRiwayatReview({
      action: 'approve', permohonanId: 'p1', jumlahGuruDiminta: 3, actorId: 'u1',
    })).toMatchObject({ status: 'DIPENUHI', jumlahDiminta: 3, jumlahDisetujui: 3, sumber: 'SISTEM' })
  })

  it('reject archives as TIDAK_DIPENUHI with zero count', () => {
    expect(buildRiwayatReview({
      action: 'reject', permohonanId: 'p1', jumlahGuruDiminta: 3, actorId: 'u1', catatan: 'tidak sesuai',
    })).toMatchObject({ status: 'TIDAK_DIPENUHI', jumlahDisetujui: 0, catatanLembaga: 'tidak sesuai' })
  })
})
