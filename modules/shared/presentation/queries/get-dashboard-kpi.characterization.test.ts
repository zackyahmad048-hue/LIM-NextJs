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
    mockSource.mockResolvedValue([
      [{ id: 'l1', status: 'SENT' }, { id: 'l2', status: 'DIKETIK' }, { id: 'l3', status: 'REVIEW' }],
      [
        { id: 'lm1', periodeMinggu: 11, periodeTahun: 2026, tanggalLapor: new Date('2026-03-10T00:00:00.000Z'), statusHonor: 'BELUM' },
        { id: 'lm2', periodeMinggu: 11, periodeTahun: 2026, tanggalLapor: new Date('2026-03-10T00:00:00.000Z'), statusHonor: 'SUDAH_SESUAI' },
        { id: 'lm-old', periodeMinggu: 10, periodeTahun: 2026, tanggalLapor: new Date('2026-03-03T00:00:00.000Z'), statusHonor: 'BELUM' },
      ],
      [{ id: 'e1', statusMediasi: 'MENUNGGU_PUSAT' }, { id: 'e2', statusMediasi: 'SELESAI' }],
      [{ id: 'd1', status: 'AKTIF' }],
      [{ id: 'a1', delegasiId: 'd1', isApproved: false }, { id: 'a2', delegasiId: 'd1', isApproved: true }],
      [{ id: 's1', unitId: 'u1' }],
      [{ id: 'p1', status: 'BERJALAN' }, { id: 'p2', status: 'SELESAI' }],
      [{ id: 'lh1', penugasanId: 'p1' }],
      [{ id: 'j1', tanggal: new Date('2026-03-10T00:00:00.000Z') }],
      [{ id: 'pa1', status: 'DRAFT' }],
      [{ id: 'ar1', status: 'DRAFT' }, { id: 'ar2', status: 'PUBLISHED' }],
      [{ id: 'k1', status: 'PENDING_REVIEW' }, { id: 'k2', status: 'PUBLISHED' }],
      [{ id: 'db1', status: 'AKTIF' }, { id: 'db2', status: 'LULUS_GRADUASI' }],
      [{ id: 'lb1' }, { id: 'lb2' }],
    ])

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
