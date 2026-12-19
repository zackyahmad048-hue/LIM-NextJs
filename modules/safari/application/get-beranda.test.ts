import { describe, expect, it, vi } from 'vitest'
import { getBerandaDelegasiJurnal, getBerandaDelegasiProfil, getBerandaPanitiaLaporan, getBerandaPanitiaRingkasan, getBerandaWilayah, getBerandaAdminSafari, type BerandaActor } from './get-beranda'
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

describe('getBerandaWilayah', () => {
  const panitiaScope = [
    { id: 'pan1', label: 'SD-01 — Satu' },
    { id: 'pan2', label: 'SD-02 — Dua' },
  ]
  function repoWilayah() {
    const hariIni = hariIniWibUtc(INSTANT)
    const kunci = hariIni.toISOString().slice(0, 10)
    return {
      jurnalRepo: {
        listRoster: vi.fn(async () => [
          { delegasiId: 'd1', namaLengkap: 'A', panitiaSafariDaerahId: 'pan1', jurnal: { [kunci]: 'j1' } },
          { delegasiId: 'd2', namaLengkap: 'B', panitiaSafariDaerahId: 'pan1', jurnal: {} },
          { delegasiId: 'd3', namaLengkap: 'C', panitiaSafariDaerahId: 'pan2', jurnal: {} },
          { delegasiId: 'd4', namaLengkap: 'D', panitiaSafariDaerahId: 'pan2', jurnal: {} },
        ]),
      },
      // pan1 sudah mengirim I, II; III-V masih kurang (sebagian terkirim).
      laporanRepo: {
        ringkasanTerkirimPerPanitia: vi.fn(async () => [
          { panitiaSafariDaerahId: 'pan1', jenis: 'I', jumlah: 1 },
          { panitiaSafariDaerahId: 'pan1', jenis: 'II', jumlah: 1 },
        ]),
      },
    }
  }

  it('persen = jurnal hari ini / delegasi aktif; tertinggal terurut', async () => {
    const { jurnalRepo, laporanRepo } = repoWilayah()
    const hasil = await getBerandaWilayah(jurnalRepo as never, laporanRepo as never, panitiaScope, INSTANT)
    expect(hasil).toMatchObject({ jumlahPanitia: 2, delegasiAktif: 4, jurnalHariIni: 1, persenJurnalHariIni: 25 })
    expect(hasil.perluDibantu[0]).toMatchObject({ panitiaId: 'pan2', belumMengisi: 2, laporanKurang: ['I', 'II', 'III', 'IV', 'V'] })
    expect(hasil.perluDibantu[1]).toMatchObject({ panitiaId: 'pan1', belumMengisi: 1, laporanKurang: ['III', 'IV', 'V'] })
  })

  it('laporan lengkap = kelima jenis I-V DIKIRIM (sebagian tidak hit)', async () => {
    const { jurnalRepo, laporanRepo } = repoWilayah()
    laporanRepo.ringkasanTerkirimPerPanitia.mockResolvedValue([
      { panitiaSafariDaerahId: 'pan1', jenis: 'I', jumlah: 1 },
      { panitiaSafariDaerahId: 'pan1', jenis: 'II', jumlah: 1 },
      { panitiaSafariDaerahId: 'pan1', jenis: 'III', jumlah: 1 },
      { panitiaSafariDaerahId: 'pan1', jenis: 'IV', jumlah: 1 },
      { panitiaSafariDaerahId: 'pan1', jenis: 'V', jumlah: 1 },
    ])
    const hasil = await getBerandaWilayah(jurnalRepo as never, laporanRepo as never, panitiaScope, INSTANT)
    expect(hasil.panitiaLaporanLengkap).toBe(1)
    const pan1 = hasil.perluDibantu.find((p) => p.panitiaId === 'pan1')
    // Masih masuk daftar karena 1 delegasinya belum mengisi, tapi laporannya tidak lagi kurang.
    expect(pan1?.laporanKurang).toEqual([])
  })

  it('cakupan kosong -> angka nol, bukan error', async () => {
    const { jurnalRepo, laporanRepo } = repoWilayah()
    jurnalRepo.listRoster.mockResolvedValue([])
    const hasil = await getBerandaWilayah(jurnalRepo as never, laporanRepo as never, [], INSTANT)
    expect(hasil).toMatchObject({ jumlahPanitia: 0, delegasiAktif: 0, persenJurnalHariIni: 0, perluDibantu: [] })
  })
})

describe('getBerandaAdminSafari', () => {
  it('kartu angka + perlu perhatian', async () => {
    const hariIni = hariIniWibUtc(INSTANT)
    const jurnalRepo = {
      list: vi.fn(async () => ({ rows: [], total: 31 })),
      listBelumMengisi: vi.fn(async () => [{ delegasiId: 'd9', namaLengkap: 'Zaki', panitiaSafariDaerahId: 'pan1' }]),
    }
    const delegasiRepo = { listDelegasiSafari: vi.fn(async () => ({ rows: [], total: 180 })) }
    const laporanRepo = {
      ringkasanTerkirimPerPanitia: vi.fn(async () => [
        { panitiaSafariDaerahId: 'pan1', jenis: 'I', jumlah: 4 },
        { panitiaSafariDaerahId: 'pan1', jenis: 'II', jumlah: 4 },
        { panitiaSafariDaerahId: 'pan1', jenis: 'III', jumlah: 4 },
        { panitiaSafariDaerahId: 'pan1', jenis: 'IV', jumlah: 4 },
        { panitiaSafariDaerahId: 'pan1', jenis: 'V', jumlah: 4 },
      ]),
    }
    void hariIni
    const hasil = await getBerandaAdminSafari(
      jurnalRepo as never,
      delegasiRepo as never,
      laporanRepo as never,
      [
        { id: 'pan1', label: 'SD-01 — Satu' },
        { id: 'pan2', label: 'SD-02 — Dua' },
      ],
      INSTANT,
    )
    expect(hasil).toMatchObject({ jumlahPanitia: 2, delegasiAktif: 180, jurnalHariIni: 31, panitiaLaporanLengkap: 1 })
    expect(hasil.belumMengisiHariIni).toEqual([{ delegasiId: 'd9', namaLengkap: 'Zaki' }])
    expect(hasil.panitiaBelumLengkap).toEqual([{ id: 'pan2', label: 'SD-02 — Dua', kurang: ['I', 'II', 'III', 'IV', 'V'] }])
  })
})
