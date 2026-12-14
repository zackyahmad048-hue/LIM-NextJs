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

describe('getDashboardKpiData (karakterisasi)', () => {
  afterEach(() => vi.clearAllMocks())

  it('OWNER/PW: memetakan seluruh KPI dari sumber data (hasil tidak boleh berubah)', async () => {
    mockSource.mockResolvedValue({
      persuratan: {
        byStatus: [
          { status: 'SENT', count: 1 },
          { status: 'DIKETIK', count: 1 },
          { status: 'REVIEW', count: 1 },
        ],
      },
      wajibKhidmah: { laporanMinggu: 2, honorBelum: 1, evaluasiMenungguPusat: 1 },
      safari: { delegasi: 1, jurnalPending: 1 },
      pesantrenRamadan: { sekolah: 1, penugasanBerjalan: 1, laporanHarian: 1 },
      falak: { jadwal: 1, penetapan: 1 },
      cms: { draft: 1, published: 1 },
      dakwahDigital: { pendingReview: 1, published: 1 },
      daerahBinaan: { total: 2, lulusGradsiasi: 1, laporanBulanan: 2 },
    })

    const result = await getDashboardKpiData()

    expect(result.persuratan.items).toEqual([
      { id: 'total', label: 'Total Surat', value: 3 },
      { id: 'sent', label: 'Surat Terkirim', value: 1 },
      { id: 'pending', label: 'Surat Belum Terkirim', value: 2 },
    ])
    expect(result.wajibKhidmah.items).toEqual([
      { id: 'laporan', label: 'Laporan Minggu', value: 2 },
      { id: 'evaluasi', label: 'Evaluasi Menunggu Pusat', value: 1 },
      { id: 'honor', label: 'Honor Tidak Sesuai', value: 1 },
    ])
    expect(result.safari.items).toEqual([
      { id: 'delegasi', label: 'Delegasi Safari', value: 1 },
      { id: 'jurnalPending', label: 'Jurnal Pending Approval', value: 1 },
    ])
    expect(result.pesantrenRamadan.items).toEqual([
      { id: 'sekolah', label: 'Sekolah Mitra', value: 1 },
      { id: 'penugasan', label: 'Penugasan Berjalan', value: 1 },
      { id: 'laporan', label: 'Laporan Harian Pengajar', value: 1 },
    ])
    expect(result.falak.items).toEqual([
      { id: 'jadwal', label: 'Jadwal Shalat', value: 1 },
      { id: 'penetapan', label: 'Penetapan Awal Bulan', value: 1 },
    ])
    expect(result.cms.items).toEqual([
      { id: 'draft', label: 'Draft', value: 1 },
      { id: 'published', label: 'Published', value: 1 },
    ])
    expect(result.dakwahDigital.items).toEqual([
      { id: 'pending', label: 'Pending Review', value: 1 },
      { id: 'published', label: 'Published', value: 1 },
    ])
    expect(result.daerahBinaan.items).toEqual([
      { id: 'daerah', label: 'Wilayah Binaan', value: 2 },
      { id: 'lulus', label: 'Lulus Gradsiasi', value: 1 },
      { id: 'laporan', label: 'Laporan Bulanan', value: 2 },
    ])
  })
})
