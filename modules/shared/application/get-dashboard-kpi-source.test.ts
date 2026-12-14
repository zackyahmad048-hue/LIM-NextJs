import { describe, it, expect, vi, beforeEach } from 'vitest'

const tx = {
  letter: { groupBy: vi.fn().mockResolvedValue([]) },
  laporanMingguan: { count: vi.fn().mockResolvedValue(0) },
  evaluasiKasus: { count: vi.fn().mockResolvedValue(0) },
  delegasiSafari: { count: vi.fn().mockResolvedValue(0) },
  approvalJurnal: { count: vi.fn().mockResolvedValue(0) },
  sekolahMitra: { count: vi.fn().mockResolvedValue(0) },
  penugasanPesantren: { count: vi.fn().mockResolvedValue(0) },
  laporanHarianPengajar: { count: vi.fn().mockResolvedValue(0) },
  jadwalShalat: { count: vi.fn().mockResolvedValue(0) },
  penetapanAwalBulan: { count: vi.fn().mockResolvedValue(0) },
  article: { count: vi.fn().mockResolvedValue(0) },
  kontenDakwah: { count: vi.fn().mockResolvedValue(0) },
  daerahBinaan: { count: vi.fn().mockResolvedValue(0) },
  laporanBulananBinaan: { count: vi.fn().mockResolvedValue(0) },
}

const txSpy = vi.fn(async (fn: (t: typeof tx) => Promise<unknown>) => fn(tx))
vi.mock('@/lib/prisma', () => ({
  prisma: { $transaction: (fn: (t: typeof tx) => Promise<unknown>) => txSpy(fn) },
}))

import { getDashboardKpiSource } from './get-dashboard-kpi-source'

describe('getDashboardKpiSource', () => {
  beforeEach(() => vi.clearAllMocks())

  it('memakai transaksi interaktif (callback) dan count/groupBy, bukan findMany', async () => {
    const now = new Date('2026-03-10T00:00:00.000Z')
    await getDashboardKpiSource({ minggu: 11, tahun: 2026 }, now)

    // bentuk interaktif: callback, bukan array batch
    expect(txSpy).toHaveBeenCalledTimes(1)
    expect(typeof txSpy.mock.calls[0][0]).toBe('function')

    expect(tx.letter.groupBy).toHaveBeenCalledWith({
      by: ['status'],
      _count: { _all: true },
    })

    // filter minggu ISO + tanggalLapor <= now dipertahankan
    expect(tx.laporanMingguan.count).toHaveBeenNthCalledWith(1, {
      where: { periodeMinggu: 11, periodeTahun: 2026, tanggalLapor: { lte: now } },
    })
    expect(tx.laporanMingguan.count).toHaveBeenNthCalledWith(2, {
      where: {
        periodeMinggu: 11,
        periodeTahun: 2026,
        tanggalLapor: { lte: now },
        statusHonor: 'BELUM',
      },
    })

    // evaluasi menunggu pusat (filter tetap)
    expect(tx.evaluasiKasus.count).toHaveBeenCalledWith({
      where: { statusMediasi: 'MENUNGGU_PUSAT' },
    })

    // safari jurnal pending
    expect(tx.approvalJurnal.count).toHaveBeenCalledWith({ where: { isApproved: false } })
    // penugasan pesantren berjalan
    expect(tx.penugasanPesantren.count).toHaveBeenCalledWith({ where: { status: 'BERJALAN' } })
    // daerah binaan lulus
    expect(tx.daerahBinaan.count).toHaveBeenCalledWith({ where: { status: 'LULUS_GRADUASI' } })
  })
})
