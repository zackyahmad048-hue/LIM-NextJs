import { describe, it, expect, vi, afterEach } from 'vitest'
import { getDashboardKpiData } from './get-dashboard-kpi.query'
import { getDashboardKpiSource } from '@/modules/shared/application/get-dashboard-kpi-source'

vi.mock('@/modules/shared/application/get-dashboard-kpi-source', () => ({
  getDashboardKpiSource: vi.fn(),
}))

vi.mock('@/modules/shared/domain/jakarta-date', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/shared/domain/jakarta-date')>()
  return { ...actual, getJakartaIsoWeek: vi.fn(() => ({ minggu: 11, tahun: 2026 })) }
})

const mockSource = getDashboardKpiSource as unknown as ReturnType<typeof vi.fn>

describe('getDashboardKpiData', () => {
  afterEach(() => vi.clearAllMocks())

  it('memfilter KPI Wajib Khidmah ke periode minggu berjalan (WIB, Senin–Minggu)', async () => {
    mockSource.mockResolvedValue([
      [], // letters
      [
        { id: 'l1', periodeMinggu: 11, periodeTahun: 2026, tanggalLapor: new Date('2026-03-10T00:00:00.000Z'), statusHonor: 'BELUM' },
        { id: 'l2', periodeMinggu: 10, periodeTahun: 2026, tanggalLapor: new Date('2026-03-03T00:00:00.000Z'), statusHonor: 'BELUM' },
      ], // laporanMingguan
      [], // evaluasiKasus
      [], // delegasiSafari
      [], // approvalJurnal
      [], // sekolahMitra
      [], // penugasanPesantren
      [], // laporanHarianPengajar
      [], // jadwalShalat
      [], // penetapanAwalBulan
      [], // artikel
      [], // kontenDakwah
      [], // daerahBinaan
      [], // laporanBulanan
    ])

    const result = await getDashboardKpiData()

    const laporan = result.wajibKhidmah.items.find((i) => i.id === 'laporan')
    const honor = result.wajibKhidmah.items.find((i) => i.id === 'honor')
    expect(laporan?.value).toBe(1)
    expect(honor?.value).toBe(1)
  })
})
