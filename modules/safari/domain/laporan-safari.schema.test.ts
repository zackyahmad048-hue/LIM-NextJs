import { describe, it, expect } from 'vitest'
import {
  fieldValuesOf,
  hapusTerkirimSchema,
  isJenisLaporanSafari,
  kirimSchemas,
  periodeLaporanSchema,
  simpanDraftSchemas,
} from './laporan-safari.schema'
import { JENIS_LAPORAN_SAFARI, LAPORAN_SAFARI_FIELDS } from './laporan-safari.types'

describe('periodeLaporanSchema (format fresh 1448H + kalender)', () => {
  it('menerima 1448H dan 2026 / 2026-03', () => {
    expect(periodeLaporanSchema.safeParse('1448H').success).toBe(true)
    expect(periodeLaporanSchema.safeParse('2026').success).toBe(true)
    expect(periodeLaporanSchema.safeParse('2026-03').success).toBe(true)
  })

  it('menolak format lain', () => {
    expect(periodeLaporanSchema.safeParse('ramadan').success).toBe(false)
    expect(periodeLaporanSchema.safeParse('2026-3').success).toBe(false)
    expect(periodeLaporanSchema.safeParse('1448').success).toBe(true)
  })
})

describe('simpanDraftSchemas (longgar)', () => {
  it.each(JENIS_LAPORAN_SAFARI)('jenis %s lolos tanpa field isian', (jenis) => {
    const r = simpanDraftSchemas[jenis].safeParse({ periode: '1448H' })
    expect(r.success).toBe(true)
  })

  it('menolak periode tidak valid', () => {
    const r = simpanDraftSchemas.I.safeParse({ periode: 'abc' })
    expect(r.success).toBe(false)
  })
})

describe('kirimSchemas (ketat: semua field wajib, angka boleh 0)', () => {
  it.each(JENIS_LAPORAN_SAFARI)('jenis %s menolak field kosong', (jenis) => {
    const r = kirimSchemas[jenis].safeParse({ panitiaSafariDaerahId: 'c'.repeat(25).padEnd(25, 'a'), periode: '1448H' })
    expect(r.success).toBe(false)
  })

  it('jenis I lolos bila semua terisi (angka 0 boleh)', () => {
    const r = kirimSchemas.I.safeParse({
      panitiaSafariDaerahId: 'cjld2cjxh0000qzrmn831i7rn',
      periode: '1448H',
      jumlahDelegasiWajib: 0,
      jumlahDelegasiNonWajib: 0,
      jumlahDelegasiQodlo: 0,
      teknisPemberangkatan: 'Berangkat ba\'da tarawih',
      lokasiSafariDakwah: 'Desa X',
      titikDakwah: 'Masjid X',
      titikMukim: 'Rumah warga X',
      mckDanFasilitas: 'Baik',
    })
    expect(r.success).toBe(true)
  })
})

describe('fieldValuesOf + hapusTerkirimSchema', () => {
  it('mengambil field sesuai jenis', () => {
    const row = { panitiaSafariDaerahId: 'p1', periode: '1448H', konsumsi: 'Nasi', extra: 'x' }
    expect(fieldValuesOf('II', row)).toEqual({
      panitiaSafariDaerahId: 'p1',
      periode: '1448H',
      cekKegiatanDelegasi: undefined,
      konsumsi: 'Nasi',
      kondisiEkonomiMasyarakat: undefined,
      sikapPerhatianPcPwHimasal: undefined,
      cekDataDelegasiDanMediator: undefined,
      sowanTokohMasyarakat: undefined,
    })
    expect(LAPORAN_SAFARI_FIELDS.II.length).toBe(6)
  })

  it('alasan hapus terkirim minimal 10 karakter', () => {
    expect(hapusTerkirimSchema.safeParse({ alasan: 'salah' }).success).toBe(false)
    expect(hapusTerkirimSchema.safeParse({ alasan: 'salah kirim periode' }).success).toBe(true)
  })

  it('isJenisLaporanSafari mengenali I..V saja', () => {
    expect(isJenisLaporanSafari('III')).toBe(true)
    expect(isJenisLaporanSafari('VI')).toBe(false)
    expect(isJenisLaporanSafari('1')).toBe(false)
  })
})
