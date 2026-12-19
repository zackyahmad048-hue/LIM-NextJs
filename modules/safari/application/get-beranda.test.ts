import { describe, expect, it, vi } from 'vitest'
import { getBerandaDelegasi, getBerandaPanitia, type BerandaActor } from './get-beranda'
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

describe('getBerandaDelegasi', () => {
  it('status hari ini + 7 hari terakhir + profil berlabel Non-Wajib', async () => {
    const jurnalRepo = jurnalRepoDelegasi()
    const delegasiRepo = {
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
    const hasil = await getBerandaDelegasi(jurnalRepo as never, delegasiRepo as never, AKTOR_DELEGASI, INSTANT)

    expect(hasil.sudahHariIni).toBe(true)
    expect(hasil.tujuhHari).toHaveLength(7)
    expect(hasil.tujuhHari[6]?.sudah).toBe(true)
    expect(hasil.tujuhHari[5]?.sudah).toBe(true)
    expect(hasil.tujuhHari[0]?.sudah).toBe(false)
    expect(hasil.statusLabel).toBe('Non-Wajib')
    expect(hasil.kelas).toBe("Ma'had Aly Semester II")
    expect(hasil.panitiaLabel).toBe('SD-03 — Surabaya')
    // Rentang query = 7 hari WIB yang sama, dibatasi delegasinya sendiri.
    expect(jurnalRepo.list).toHaveBeenCalledWith(
      expect.objectContaining({ delegasiId: 'd1', sampai: hariIniWibUtc(INSTANT) }),
    )
  })

  it('belum mengisi hari ini', async () => {
    const jurnalRepo = jurnalRepoDelegasi()
    jurnalRepo.list.mockResolvedValue({ rows: [], total: 0 })
    const delegasiRepo = { findDelegasiSafariById: vi.fn(async () => ({ id: 'd1', namaLengkap: 'Ahmad Fauzi', kelas: null, bagian: null, kategoriDelegasi: 'WAJIB', panitiaKodeIndeks: null, panitiaNama: null })) }
    const hasil = await getBerandaDelegasi(jurnalRepo as never, delegasiRepo as never, AKTOR_DELEGASI, INSTANT)
    expect(hasil.sudahHariIni).toBe(false)
    expect(hasil.tujuhHari.every((h) => !h.sudah)).toBe(true)
    expect(hasil.statusLabel).toBe('Wajib')
  })

  it('akun tanpa baris delegasi -> NOT_FOUND', async () => {
    const jurnalRepo = { findDelegasiByUserId: vi.fn(async () => null), list: vi.fn() }
    await expect(getBerandaDelegasi(jurnalRepo as never, {} as never, AKTOR_DELEGASI, INSTANT)).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('getBerandaPanitia', () => {
  it('hanya panitianya: belum mengisi, hitung aktif, status laporan I-V', async () => {
    const jurnalRepo = {
      findPanitiaIdByUserId: vi.fn(async () => 'pan-milik'),
      listBelumMengisi: vi.fn(async () => [{ delegasiId: 'd2', namaLengkap: 'Budi', panitiaSafariDaerahId: 'pan-milik' }]),
    }
    const delegasiRepo = { listDelegasiSafari: vi.fn(async () => ({ rows: [], total: 12 })) }
    const laporanRepo = {
      list: vi.fn(async (jenis: string) => ({
        rows: jenis === 'I' ? [{ status: 'DIKIRIM' }] : jenis === 'II' ? [{ status: 'DRAFT' }] : [],
        total: 1,
      })),
    }

    const hasil = await getBerandaPanitia(jurnalRepo as never, delegasiRepo as never, laporanRepo as never, AKTOR_PANITIA, INSTANT)

    expect(jurnalRepo.listBelumMengisi).toHaveBeenCalledWith(hariIniWibUtc(INSTANT), 'pan-milik')
    expect(delegasiRepo.listDelegasiSafari).toHaveBeenCalledWith(
      expect.objectContaining({ panitiaSafariDaerahId: 'pan-milik', status: 'aktif' }),
    )
    expect(hasil.delegasiAktif).toBe(12)
    expect(hasil.sudahMengisiHariIni).toBe(11)
    expect(hasil.belumMengisi).toEqual([{ delegasiId: 'd2', namaLengkap: 'Budi' }])
    expect(hasil.laporan).toEqual([
      { jenis: 'I', status: 'terkirim' },
      { jenis: 'II', status: 'draf' },
      { jenis: 'III', status: 'belum' },
      { jenis: 'IV', status: 'belum' },
      { jenis: 'V', status: 'belum' },
    ])
  })

  it('akun panitia tidak terpetakan -> NOT_FOUND', async () => {
    const jurnalRepo = { findPanitiaIdByUserId: vi.fn(async () => null) }
    await expect(getBerandaPanitia(jurnalRepo as never, {} as never, {} as never, AKTOR_PANITIA, INSTANT)).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })
})
