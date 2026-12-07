import { describe, expect, it } from 'vitest'
import {
  permohonanFormDataToObject,
  presignPermohonanUploadSchema,
  submitPermohonanGuruBantuSchema,
} from './permohonan-guru-bantu.schema'

const FOTO = 'uploads/permohonan-guru-bantu/2026/0f8fad5b-d9cb-469f-a165-70867728950e.jpg'
const FOTO2 = 'uploads/permohonan-guru-bantu/2026/7c9e6679-7425-40de-944b-e07fc1f90ae7.png'
const PDF = 'uploads/permohonan-guru-bantu/2026/16fd2706-8baf-433b-82eb-8c7fada847da.pdf'

function validInput(): Record<string, unknown> {
  return {
    namaLembagaPendidikan: 'Madrasah Diniyah Al-Hikmah',
    rtRw: '003/005',
    desaKelurahan: 'Sumberejo',
    kecamatan: 'Ngadiluwih',
    kabupatenKota: 'Kediri',
    provinsi: 'Jawa Timur',
    noTeleponLembaga: '0354 123456',
    mediaSosial: '',
    namaPengasuh: 'KH. Ahmad',
    statusPengasuh: 'ALUMNI_LIRBOYO',
    alumniTahunPengasuh: '1998',
    statusPengasuhLainnya: '',
    noHpPengasuh: '+6281234567890',
    fotoPengasuhUrl: FOTO,
    namaPJ: 'Ust. Hasan',
    statusPJ: 'WALI_SANTRI',
    alumniTahunPJ: '2001',
    statusPJLainnya: '',
    noHpPJ: '081298765432',
    fotoPJUrl: FOTO2,
    lokasiMadrasah: 'LUAR_PESANTREN',
    jenisPendidikan: ['MADRASAH_DINIYAH', 'TPQ'],
    bahasaKitab: ['JAWA'],
    bahasaPengantar: ['INDONESIA'],
    jenisKeahlian: 'MODERN',
    jumlahPengurusPutra: '4',
    jumlahPengurusPutri: '3',
    jumlahSantriPutra: '60',
    jumlahSantriPutri: '55',
    jumlahGuruDiminta: '2',
    tugasDiamanatkan: 'Mengajar kelas Ula',
    kitabAkanDiajarkan: "Jurumiyah, Safinatun Naja",
    catatanCalonGuru: 'Tinggal di asrama lembaga',
    filePdfUrl: PDF,
  }
}

describe('submitPermohonanGuruBantuSchema', () => {
  it('menerima input lengkap dan mengubah angka', () => {
    // Arrange
    const input = validInput()
    // Act
    const result = submitPermohonanGuruBantuSchema.safeParse(input)
    // Assert
    expect(result.success).toBe(true)
    if (!result.success) return
    expect(result.data.jumlahSantriPutra).toBe(60)
    expect(result.data.mediaSosial).toBeUndefined()
  })

  it('membuang tahun alumni bila status bukan alumni Lirboyo', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse(validInput())
    expect(result.success && result.data.alumniTahunPJ).toBe(undefined)
  })

  it('mewajibkan tahun alumni untuk alumni Lirboyo', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({ ...validInput(), alumniTahunPengasuh: '' })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('alumniTahunPengasuh')
  })

  it('mewajibkan keterangan bila status Lainnya', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({ ...validInput(), statusPJ: 'LAINNYA' })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('statusPJLainnya')
  })

  it('menolak key berkas di luar folder permohonan', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({
      ...validInput(),
      filePdfUrl: 'uploads/letter-attachment/2026/16fd2706-8baf-433b-82eb-8c7fada847da.pdf',
    })
    expect(result.success).toBe(false)
  })

  it('menolak foto berformat PDF', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({ ...validInput(), fotoPJUrl: PDF })
    expect(result.success).toBe(false)
  })

  it('mewajibkan minimal satu jenis pendidikan dan guru diminta minimal 1', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({
      ...validInput(),
      jenisPendidikan: [],
      jumlahGuruDiminta: '0',
    })
    expect(result.success).toBe(false)
    if (result.success) return
    const errors = result.error.flatten().fieldErrors
    expect(errors).toHaveProperty('jenisPendidikan')
    expect(errors).toHaveProperty('jumlahGuruDiminta')
  })

  it('wajib mengisi jenis keahlian calon guru (salaf/modern/lainnya)', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({
      ...validInput(),
      jenisKeahlian: undefined,
    })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('jenisKeahlian')
  })

  it('menerima jenis keahlian SALAF, MODERN, dan LAINNYA', () => {
    for (const jenis of ['SALAF', 'MODERN', 'LAINNYA'] as const) {
      const result = submitPermohonanGuruBantuSchema.safeParse({
        ...validInput(),
        jenisKeahlian: jenis,
      })
      expect(result.success).toBe(true)
      if (!result.success) return
      expect(result.data.jenisKeahlian).toBe(jenis)
    }
  })

  it('menolak jenis keahlian di luar SALAF/MODERN/LAINNYA', () => {
    const result = submitPermohonanGuruBantuSchema.safeParse({
      ...validInput(),
      jenisKeahlian: 'HYBRID',
    })
    expect(result.success).toBe(false)
    if (result.success) return
    expect(result.error.flatten().fieldErrors).toHaveProperty('jenisKeahlian')
  })
})

describe('presignPermohonanUploadSchema', () => {
  it('menolak foto di atas 2 MB', () => {
    const result = presignPermohonanUploadSchema.safeParse({
      kind: 'foto',
      contentType: 'image/jpeg',
      size: 2 * 1024 * 1024 + 1,
    })
    expect(result.success).toBe(false)
  })

  it('menolak dokumen selain PDF', () => {
    const result = presignPermohonanUploadSchema.safeParse({ kind: 'dokumen', contentType: 'image/png', size: 1000 })
    expect(result.success).toBe(false)
  })

  it('menerima PDF 5 MB', () => {
    const result = presignPermohonanUploadSchema.safeParse({
      kind: 'dokumen',
      contentType: 'application/pdf',
      size: 5 * 1024 * 1024,
    })
    expect(result.success).toBe(true)
  })
})

describe('permohonanFormDataToObject', () => {
  it('mengumpulkan pilihan ganda dan mengabaikan File', () => {
    const fd = new FormData()
    fd.append('namaPJ', 'Hasan')
    fd.append('bahasaKitab', 'JAWA')
    fd.append('bahasaKitab', 'MADURA')
    fd.append('fotoPJ', new Blob(['x']), 'a.jpg')
    const obj = permohonanFormDataToObject(fd)
    expect(obj.namaPJ).toBe('Hasan')
    expect(obj.bahasaKitab).toEqual(['JAWA', 'MADURA'])
    expect(obj.jenisPendidikan).toEqual([])
    expect(obj).not.toHaveProperty('fotoPJ')
  })
})
