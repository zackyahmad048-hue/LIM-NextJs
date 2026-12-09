import { describe, expect, it } from 'vitest'
import { updateJadwalTahunAjaranSchema } from './tahun-ajaran.schema'

describe('updateJadwalTahunAjaranSchema', () => {
  it('menerima tanggal lengkap yang urut', () => {
    const r = updateJadwalTahunAjaranSchema.safeParse({
      tahunAjaranId: 'ta1',
      tanggalBukaPendaftaran: '2026-01-01',
      tanggalTutupPendaftaran: '2026-01-31',
      tanggalSeleksiLembaga: '2026-02-05',
    })
    expect(r.success).toBe(true)
  })

  it('menerima tanggal kosong (belum dibatasi)', () => {
    const r = updateJadwalTahunAjaranSchema.safeParse({
      tahunAjaranId: 'ta1',
      tanggalBukaPendaftaran: '',
      tanggalTutupPendaftaran: '',
      tanggalSeleksiLembaga: '',
    })
    expect(r.success).toBe(true)
    if (!r.success) return
    expect(r.data.tanggalBukaPendaftaran).toBeUndefined()
  })

  it('menolak tutup sebelum buka', () => {
    const r = updateJadwalTahunAjaranSchema.safeParse({
      tahunAjaranId: 'ta1',
      tanggalBukaPendaftaran: '2026-02-01',
      tanggalTutupPendaftaran: '2026-01-01',
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.error.flatten().fieldErrors).toHaveProperty('tanggalTutupPendaftaran')
  })

  it('menolak tanggal tidak valid', () => {
    const r = updateJadwalTahunAjaranSchema.safeParse({ tahunAjaranId: 'ta1', tanggalBukaPendaftaran: 'x' })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.error.flatten().fieldErrors).toHaveProperty('tanggalBukaPendaftaran')
  })
})
