import { describe, it, expect } from 'vitest'
import { createDelegasiSchema, updateDelegasiSchema } from './delegasi-safari.schema'

const dasar = {
  titikMukimId: 'tm1',
  titikDakwahId: 'td1',
  userId: 'u1',
  namaLengkap: 'Ahmad Fauzi',
  noHp: '08123456789',
}

describe('createDelegasiSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = createDelegasiSchema.safeParse({
      ...dasar,
      panitiaSafariDaerahId: '',
      jenisPondok: '',
      kategoriDelegasi: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
      expect(parsed.data.jenisPondok).toBeUndefined()
      expect(parsed.data.kategoriDelegasi).toBeUndefined()
    }
  })

  it('nilai enum tidak valid tetap ditolak', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'LAIN' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, kategoriDelegasi: 'BUKAN' }).success).toBe(false)
  })

  it('id panitia tidak valid ditolak', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, panitiaSafariDaerahId: 'bukan-cuid' }).success).toBe(false)
  })

  it('sertifikasi Al-Quran menerima boolean', () => {
    const parsed = createDelegasiSchema.safeParse({ ...dasar, sertifikasiAlQuran: true })
    expect(parsed.success).toBe(true)
  })
})

describe('updateDelegasiSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = updateDelegasiSchema.safeParse({ namaLengkap: 'Ahmad', jenisPondok: '', panitiaSafariDaerahId: '' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.jenisPondok).toBeUndefined()
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })

  it('form tanpa perubahan ditolak', () => {
    expect(updateDelegasiSchema.safeParse({ jenisPondok: '', panitiaSafariDaerahId: '' }).success).toBe(false)
  })
})
