import { describe, expect, it, vi } from 'vitest'
import { getBerandaDelegasiJurnal, getBerandaDelegasiProfil, getBerandaPanitiaLaporan, getBerandaPanitiaRingkasan, type BerandaActor } from './get-beranda'
import { hariIniWibUtc } from './jurnal-safari'

const AKTOR_DELEGASI: BerandaActor = { userId: 'u-delegasi', role: 'DELEGASI_SAFARI_DAERAH', isPanitiaManager: false }
const AKTOR_PANITIA: BerandaActor = { userId: 'u-panitia', role: 'PANITIA_SAFARI_DAERAH', isPanitiaManager: false }
// 20 Feb 2026 17:30 UTC = 21 Feb 00:30 WIB.
const INSTANT = new Date('2026-02-20T17:30:00.000Z')

function jurnalRepoDelegasi() {
  const hariIni = hariIniWibUtc(INSTANT)
  return {
    findDelegasiByUserId: vi.fn(async () => ({ id: 'd1', userId: 'u-delegasi', panitiaSafariDaerahId: 'pan1', namaLengkap: 'Ahmad Fauzi', status: 'AKTIF', deletedAt: null })),
    list: vi.fn(async () => ({
      rows: [
        { id: 'j-hari-ini', delegasiId: 'd1', tanggal: hariIni, delegasiNama: 'Ahmad Fauzi' },
        { id: 'j-kemarin', delegasiId: 'd1', tanggal: new Date(hariIni.getTime() - 86_400_000), delegasiNama: 'Ahmad Fauzi' },
      ],
      total: 2,
    })),
  }
}

const delegasiProfil = {
  findDelegasiSafariById: vi.fn(async () => ({
    id: 'd1',
    namaLengkap: 'Ahmad Fauzi',
    kelas: "Ma'had Aly Semester II",
    bagian: 'Sekretaris',
    kategoriDelegasi: 'NORMAL',
    panitiaKodeIndeks: 'SD-03',
    panitiaNama: 'Surabaya',
  })),
}

describe('getBerandaDelegasiProfil', () => {
  it('profil berlabel Non-Wajib', async () => {
    const hasil = await getBerandaDelegasiProfil(jurnalRepoDelegasi() as never, delegasiProfil as never, AKTOR_DELEGASI)
    expect(hasil).toMatchObject({ terhubung: true, statusLabel: 'Non-Wajib', kelas: "Ma'had Aly Semester II", panitiaLabel: 'SD-03 — Surabaya' })
  })

  it('akun tanpa baris delegasi -> belum terhubung, bukan error', async () => {
    const jurnalRepo = { findDelegasiByUserId: vi.fn(async () => null) }
    await expect(getBerandaDelegasiProfil(jurnalRepo as never, {} as never, AKTOR_DELEGASI)).resolves.toEqual({ terhubung: false })
  })
})

describe('getBerandaDelegasiJurnal', () => {
  it('status hari ini + 7 hari terakhir (WIB)', async () => {
    const jurnalRepo = jurnalRepoDelegasi()
    const hasil = await getBerandaDelegasiJurnal(jurnalRepo as never, AKTOR_DELEGASI, INSTANT)
    expect(hasil.terhubung).toBe(true)
    if (hasil.terhubung) {
      expect(hasil.sudahHariIni).toBe(true)
      expect(hasil.tujuhHari).toHaveLength(7)
      expect(hasil.tujuhHari[6]?.sudah).toBe(true)
      expect(hasil.tujuhHari[5]?.sudah).toBe(true)
      expect(hasil.tujuhHari[0]?.sudah).toBe(false)
    }
    expect(jurnalRepo.list).toHaveBeenCalledWith(expect.objectContaining({ delegasiId: 'd1', sampai: hariIniWibUtc(INSTANT) }))
  })

  it('akun tanpa baris delegasi -> belum terhubung, bukan error', async () => {
    const jurnalRepo = { findDelegasiByUserId: vi.fn(async () => null), list: vi.fn() }
    await expect(getBerandaDelegasiJurnal(jurnalRepo as never, AKTOR_DELEGASI, INSTANT)).resolves.toEqual({ terhubung: false })
  })
})

describe('getBerandaPanitiaRingkasan', () => {
  it('hanya panitianya: belum mengisi + hitung aktif', async () => {
    const jurnalRepo = {
      findPanitiaIdByUserId: vi.fn(async () => 'pan-milik'),
      listBelumMengisi: vi.fn(async () => [{ delegasiId: 'd2', namaLengkap: 'Budi', panitiaSafariDaerahId: 'pan-milik' }]),
    }
    const delegasiRepo = { listDelegasiSafari: vi.fn(async () => ({ rows: [], total: 12 })) }
    const hasil = await getBerandaPanitiaRingkasan(jurnalRepo as never, delegasiRepo as never, AKTOR_PANITIA, INSTANT)
    expect(jurnalRepo.listBelumMengisi).toHaveBeenCalledWith(hariIniWibUtc(INSTANT), 'pan-milik')
    expect(hasil).toEqual({
      terhubung: true,
      delegasiAktif: 12,
      sudahMengisiHariIni: 11,
      belumMengisi: [{ delegasiId: 'd2', namaLengkap: 'Budi' }],
    })
  })

  it('akun tanpa UserPanitia -> belum terhubung, bukan error', async () => {
    const jurnalRepo = { findPanitiaIdByUserId: vi.fn(async () => null) }
    await expect(getBerandaPanitiaRingkasan(jurnalRepo as never, {} as never, AKTOR_PANITIA, INSTANT)).resolves.toEqual({ terhubung: false })
  })
})

describe('getBerandaPanitiaLaporan', () => {
  it('status laporan I-V milik panitia aktor', async () => {
    const jurnalRepo = { findPanitiaIdByUserId: vi.fn(async () => 'pan-milik') }
    const laporanRepo = {
      list: vi.fn(async (jenis: string) => ({
        rows: jenis === 'I' ? [{ status: 'DIKIRIM' }] : jenis === 'II' ? [{ status: 'DRAFT' }] : [],
        total: 1,
      })),
    }
    const hasil = await getBerandaPanitiaLaporan(jurnalRepo as never, laporanRepo as never, AKTOR_PANITIA)
    expect(hasil).toEqual({
      terhubung: true,
      laporan: [
        { jenis: 'I', status: 'terkirim' },
        { jenis: 'II', status: 'draf' },
        { jenis: 'III', status: 'belum' },
        { jenis: 'IV', status: 'belum' },
        { jenis: 'V', status: 'belum' },
      ],
    })
  })

  it('akun tanpa UserPanitia -> belum terhubung, bukan error', async () => {
    const jurnalRepo = { findPanitiaIdByUserId: vi.fn(async () => null) }
    await expect(getBerandaPanitiaLaporan(jurnalRepo as never, {} as never, AKTOR_PANITIA)).resolves.toEqual({ terhubung: false })
  })
})
