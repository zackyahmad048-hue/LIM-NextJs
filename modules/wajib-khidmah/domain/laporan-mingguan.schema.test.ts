import { describe, it, expect } from 'vitest'
import { submitLaporanSchema } from './laporan-mingguan.schema'

function validInput(): Record<string, unknown> {
  return {
    penugasanId: 'pen-1',
    periodeMinggu: 1,
    periodeTahun: 2026,
    jumlahHariHadir: 6,
    keteranganAbsensi: '',
    jumlahJamaahDilakukan: 120,
    aktivitasMingguan: 'Mengajar Nahwu & Sharaf minggu ini.',
    kendala: '',
    statusHonor: 'SUDAH_SESUAI',
    namaPengisi: 'Ustadz Ahmad',
    jabatanPengisi: 'Pengajar',
  }
}

describe('submitLaporanSchema', () => {
  it('menerima periode minggu 1 hingga 26 (2x sebulan)', () => {
    for (const minggu of [1, 13, 26]) {
      const result = submitLaporanSchema.safeParse({ ...validInput(), periodeMinggu: minggu })
      expect(result.success).toBe(true)
      if (!result.success) return
      expect(result.data.periodeMinggu).toBe(minggu)
    }
  })

  it('menolak periode minggu di atas 26', () => {
    const result = submitLaporanSchema.safeParse({ ...validInput(), periodeMinggu: 27 })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('periodeMinggu')
  })

  it('menolak periode minggu 0', () => {
    const result = submitLaporanSchema.safeParse({ ...validInput(), periodeMinggu: 0 })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('periodeMinggu')
  })
})
