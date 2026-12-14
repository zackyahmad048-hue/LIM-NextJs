import { describe, it, expect, vi, afterEach } from 'vitest'

const mockTx = {
  guruBantuProfile: { count: vi.fn() },
  penugasanPesantren: { count: vi.fn() },
  periodeKhidmat: { findFirst: vi.fn() },
  penugasanStruktural: { count: vi.fn() },
  unitOrganisasi: { count: vi.fn() },
  jabatan: { count: vi.fn() },
}

vi.mock('@/lib/prisma', () => ({
  prisma: {
    $transaction: vi.fn(async (fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
  },
}))

describe('getOwnerDashboardExtras', () => {
  afterEach(() => vi.clearAllMocks())

  it('mengembalikan angka owner dan periode aktif (karakterisasi)', async () => {
    mockTx.guruBantuProfile.count.mockResolvedValue(12)
    mockTx.penugasanPesantren.count.mockResolvedValue(7)
    mockTx.periodeKhidmat.findFirst.mockResolvedValue({
      namaPeriode: '1447-1448 H',
      tahunMulai: 2025,
      tahunSelesai: 2026,
    })
    mockTx.penugasanStruktural.count.mockResolvedValue(30)
    mockTx.unitOrganisasi.count.mockResolvedValue(9)
    mockTx.jabatan.count.mockResolvedValue(15)

    const { getOwnerDashboardExtras } = await import('./get-owner-dashboard-extras')
    const result = await getOwnerDashboardExtras()

    expect(result).toEqual({
      pesertaWajibKhidmah: 12,
      pengajarPesantren: 7,
      kepengurusan: {
        periodeAktif: '1447-1448 H',
        periodeTahun: '2025–2026',
        pengurusAktif: 30,
        unit: 9,
        jabatan: 15,
      },
    })
  })

  it('periode null bila tidak ada periode aktif', async () => {
    mockTx.guruBantuProfile.count.mockResolvedValue(0)
    mockTx.penugasanPesantren.count.mockResolvedValue(0)
    mockTx.periodeKhidmat.findFirst.mockResolvedValue(null)
    mockTx.penugasanStruktural.count.mockResolvedValue(0)
    mockTx.unitOrganisasi.count.mockResolvedValue(0)
    mockTx.jabatan.count.mockResolvedValue(0)

    const { getOwnerDashboardExtras } = await import('./get-owner-dashboard-extras')
    const result = await getOwnerDashboardExtras()

    expect(result.kepengurusan).toEqual({
      periodeAktif: null,
      periodeTahun: null,
      pengurusAktif: 0,
      unit: 0,
      jabatan: 0,
    })
  })
})
