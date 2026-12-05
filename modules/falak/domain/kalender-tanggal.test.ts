import { describe, expect, it } from 'vitest'
import { keHijri, keJawa, kePasaran } from './kalender-tanggal'

// Referensi independen: jadwalsholat/app.nu.or.id (Hijri) dan
// tanggalanjawa.com/api/calendar (Jawa), diperiksa 6 Des 2026.
const tanggal = (iso: string) => new Date(`${iso}T00:00:00Z`)

describe('keHijri', () => {
  it('memakai tanggal mulai dan panjang bulan dari data NU Online', () => {
    expect(keHijri(tanggal('2026-06-17'))).toEqual({
      hari: 1, bulan: 1, namaBulan: 'Muharam', tahun: 1448,
    })
    expect(keHijri(tanggal('2026-12-06'))).toEqual({
      hari: 26, bulan: 6, namaBulan: 'Jumadal Akhirah', tahun: 1448,
    })
  })

  it('berpindah ke tahun berikutnya pada akhir bulan', () => {
    expect(keHijri(tanggal('2026-06-16'))).toEqual({
      hari: 30, bulan: 12, namaBulan: 'Dzulhijjah', tahun: 1447,
    })
  })

  it('mengembalikan null di luar rentang data', () => {
    expect(keHijri(tanggal('1900-01-01'))).toBeNull()
  })
})

describe('keJawa', () => {
  it('memberikan bulan dan tahun Jawa lengkap', () => {
    expect(keJawa(tanggal('2026-12-06'))).toEqual({
      hari: 'Minggu', pasaran: 'Pahing', tanggal: 25,
      bulan: 'Jumadil Akhir', tahun: 1960, namaTahun: 'Be',
    })
    expect(keJawa(tanggal('2022-01-01'))).toMatchObject({
      tanggal: 27, bulan: 'Jumadil Awal', tahun: 1955,
    })
    expect(keJawa(tanggal('2026-06-17'))).toMatchObject({
      tanggal: 1, bulan: 'Sura', tahun: 1960,
    })
  })

  it('mengabaikan jam agar hasil tidak berubah dengan waktu pengambilan', () => {
    const siang = new Date(2026, 11, 6, 15, 30)
    expect(keJawa(siang)).toEqual(keJawa(tanggal('2026-12-06')))
  })
})

describe('kePasaran', () => {
  it('mengikuti siklus lima hari', () => {
    expect(kePasaran(tanggal('2026-12-06'))).toBe('Pahing')
    expect(kePasaran(tanggal('1945-08-17'))).toBe('Legi')
  })
})
