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
    mockSource.mockResolvedValue({
      persuratan: { byStatus: [] },
      wajibKhidmah: { laporanMinggu: 1, honorBelum: 1, evaluasiMenungguPusat: 0 },
      safari: { delegasi: 0, jurnalPending: 0 },
      pesantrenRamadan: { sekolah: 0, penugasanBerjalan: 0, laporanHarian: 0 },
      falak: { jadwal: 0, penetapan: 0 },
      cms: { draft: 0, published: 0 },
      dakwahDigital: { pendingReview: 0, published: 0 },
      daerahBinaan: { total: 0, lulusGradsiasi: 0, laporanBulanan: 0 },
    })

    const result = await getDashboardKpiData()

    // Periode ISO minggu berjalan (mock: minggu 11/2026) diteruskan ke source.
    expect(mockSource).toHaveBeenCalledWith({ minggu: 11, tahun: 2026 }, expect.any(Date))
    const laporan = result.wajibKhidmah.items.find((i) => i.id === 'laporan')
    const honor = result.wajibKhidmah.items.find((i) => i.id === 'honor')
    expect(laporan?.value).toBe(1)
    expect(honor?.value).toBe(1)
  })
})
