import { describe, expect, it } from 'vitest'
import { createPenugasanSchema } from './penugasan.schema'

function validInput(): Record<string, unknown> {
  return {
    guruBantuId: 'g1',
    lembagaId: 'l1',
    dosenPenanggungId: 'u1',
    tanggalMulai: '2026-01-05',
  }
}

describe('createPenugasanSchema', () => {
  it('menerima input minimal dengan tanggal mulai', () => {
    const result = createPenugasanSchema.safeParse(validInput())
    expect(result.success).toBe(true)
    if (!result.success) return
    expect(result.data.tanggalMulai).toBeInstanceOf(Date)
  })

  it('menerima mandat pengawas dan tanggal seleksi', () => {
    const result = createPenugasanSchema.safeParse({
      ...validInput(),
      mandatPengawasId: 'u2',
      tanggalSeleksi: '2026-01-03',
      targetJamaahMingguan: '40',
    })
    expect(result.success).toBe(true)
    if (!result.success) return
    expect(result.data.mandatPengawasId).toBe('u2')
    expect(result.data.targetJamaahMingguan).toBe(40)
  })

  it('menolak tanpa guru bantu', () => {
    const result = createPenugasanSchema.safeParse({ ...validInput(), guruBantuId: '' })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('guruBantuId')
  })

  it('menolak tanggal mulai tidak valid', () => {
    const result = createPenugasanSchema.safeParse({ ...validInput(), tanggalMulai: 'bukan-tanggal' })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('tanggalMulai')
  })
})
