import { describe, it, expect } from 'vitest'
import { createBasecampSchema, updateBasecampSchema } from './basecamp.schema'

const dasar = {
  nama: 'Basecamp Sementara',
  alamat: 'Jl. Merdeka No. 10',
  provinsi: 'Jawa Timur',
  kabupaten: 'Surabaya',
  kecamatan: 'Gubeng',
}

describe('createBasecampSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = createBasecampSchema.safeParse({ ...dasar, status: '', panitiaSafariDaerahId: '' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.status).toBeUndefined()
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })

  it('nilai status tidak valid tetap ditolak', () => {
    expect(createBasecampSchema.safeParse({ ...dasar, status: 'ENTAH' }).success).toBe(false)
  })

  it('id panitia tidak valid ditolak', () => {
    expect(createBasecampSchema.safeParse({ ...dasar, panitiaSafariDaerahId: 'bukan-cuid' }).success).toBe(false)
  })
})

describe('updateBasecampSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = updateBasecampSchema.safeParse({ status: '', panitiaSafariDaerahId: '' })
    expect(parsed.success).toBe(false)
    const parsed2 = updateBasecampSchema.safeParse({ nama: 'Basecamp Baru', status: '', panitiaSafariDaerahId: '' })
    expect(parsed2.success).toBe(true)
    if (parsed2.success) {
      expect(parsed2.data.status).toBeUndefined()
      expect(parsed2.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })
})
