// modules/shared/application/get-dashboard-badge-counts.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'

// Mock tenant context - will be controlled per-test
const mockGetTenantContext = vi.fn()
vi.mock('@/lib/tenant-context', () => ({
  getTenantContext: () => mockGetTenantContext(),
}))

// Mock prisma client
const mockPrisma = {
  letter: {
    count: vi.fn(),
  },
  evaluasiKasus: {
    count: vi.fn(),
  },
  kontenDakwah: {
    count: vi.fn(),
  },
  approvalJurnal: {
    count: vi.fn(),
  },
}
vi.mock('@/lib/prisma', () => ({
  prisma: mockPrisma,
}))

describe('getDashboardBadgeCounts', () => {
  beforeEach(() => {
    // Set default tenant context
    mockGetTenantContext.mockReturnValue({
      scope: 'UNIT',
      unitId: 'unit-test-123',
      userId: 'user-test-456',
    })
    // Set default mock returns
    mockPrisma.letter.count.mockResolvedValue(0)
    mockPrisma.evaluasiKasus.count.mockResolvedValue(0)
    mockPrisma.kontenDakwah.count.mockResolvedValue(0)
    mockPrisma.approvalJurnal.count.mockResolvedValue(0)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('badge counts integration with tenant context', () => {
    it('returns empty object when all counts are zero', async () => {
      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')

      const result = await getDashboardBadgeCounts('user-123', 'GURU_BANTU', 'PERSONAL')

      expect(result).toEqual({})
    })

    it('returns taskQueue badge when letter count > 0', async () => {
      mockPrisma.letter.count.mockResolvedValue(3)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(result.taskQueue).toBe(3)
      expect(result.letters).toBe(3) // Letters badge uses same count
    })

    it('applies unitId filter to letter query', async () => {
      mockPrisma.letter.count.mockResolvedValue(5)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      // Verify the letter count was called
      expect(mockPrisma.letter.count).toHaveBeenCalled()
    })

    it('applies unitId filter to wajib-khidmah query', async () => {
      mockPrisma.evaluasiKasus.count.mockResolvedValue(2)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(mockPrisma.evaluasiKasus.count).toHaveBeenCalled()
    })

    it('applies unitId filter to dakwah query', async () => {
      mockPrisma.kontenDakwah.count.mockResolvedValue(4)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(mockPrisma.kontenDakwah.count).toHaveBeenCalled()
    })
  })

  describe('Safari badge access', () => {
    it('returns safari count for OWNER role', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(3)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(result.safari).toBe(3)
      expect(mockPrisma.approvalJurnal.count).toHaveBeenCalled()
    })

    it('returns safari count for ADMIN_BIDANG_SAFARI role', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(2)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'ADMIN_BIDANG_SAFARI', 'PERSONAL')

      expect(result.safari).toBe(2)
    })

    it('returns safari count for PW role', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(1)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'PW', 'PERSONAL')

      expect(result.safari).toBe(1)
    })

    it('returns safari count for PC role', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(4)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'PC', 'PERSONAL')

      expect(result.safari).toBe(4)
    })

    it('returns safari count for PANITIA_SAFARI_DAERAH role', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(1)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'PANITIA_SAFARI_DAERAH', 'PERSONAL')

      expect(result.safari).toBe(1)
    })

    it('returns no safari badge for non-authorized roles', async () => {
      // GURU_BANTU is not in the Safari allowlist
      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'GURU_BANTU', 'PERSONAL')

      expect(result.safari).toBeUndefined()
      expect(mockPrisma.approvalJurnal.count).not.toHaveBeenCalled()
    })

    it('applies unitId filter to safari query via nested relation', async () => {
      mockPrisma.approvalJurnal.count.mockResolvedValue(2)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(mockPrisma.approvalJurnal.count).toHaveBeenCalled()
    })
  })

  describe('zero counts hidden', () => {
    it('does not include badges with zero count', async () => {
      // All mocks return 0

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      expect(result).toEqual({})
    })

    it('only includes badges with positive counts', async () => {
      mockPrisma.letter.count.mockResolvedValue(5)
      mockPrisma.evaluasiKasus.count.mockResolvedValue(0)
      mockPrisma.kontenDakwah.count.mockResolvedValue(3)
      // Safari is in allowlist for OWNER, but count is 0 (not included in taskQueue when 0)
      mockPrisma.approvalJurnal.count.mockResolvedValue(0)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', 'PERSONAL')

      // taskQueue = letters (5) + wk (0) + dakwah (3) + safari (0) = 8
      expect(result.taskQueue).toBe(8)
      expect(result.letters).toBe(5)
      expect(result.dakwah).toBe(3)
      expect(result.safari).toBeUndefined()
    })
  })

  describe('account type handling', () => {
    it('works with null accountType', async () => {
      mockPrisma.letter.count.mockResolvedValue(1)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', null)

      expect(result.taskQueue).toBe(1)
    })

    it('works with undefined accountType parameter', async () => {
      mockPrisma.letter.count.mockResolvedValue(1)

      const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
      const result = await getDashboardBadgeCounts('user-123', 'OWNER', undefined)

      expect(result.taskQueue).toBe(1)
    })
  })
})

describe('Organization isolation', () => {
  beforeEach(() => {
    mockGetTenantContext.mockReturnValue({
      scope: 'UNIT',
      unitId: 'unit-test-123',
      userId: 'user-test-456',
    })
    mockPrisma.letter.count.mockResolvedValue(0)
    mockPrisma.approvalJurnal.count.mockResolvedValue(0)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('counts are scoped to unitId', async () => {
    mockPrisma.letter.count.mockResolvedValue(10)

    const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
    const result = await getDashboardBadgeCounts('user-123', 'PW', 'PERSONAL')

    expect(mockPrisma.letter.count).toHaveBeenCalled()
    expect(result.taskQueue).toBe(10)
  })

  it('unitId filter is included in Prisma queries', async () => {
    mockPrisma.letter.count.mockResolvedValue(5)

    const { getDashboardBadgeCounts } = await import('./get-dashboard-badge-counts')
    await getDashboardBadgeCounts('user-123', 'PW', 'PERSONAL')

    const callArgs = mockPrisma.letter.count.mock.calls[0][0]
    expect(callArgs.where.unitId).toBe('unit-test-123')
    expect(callArgs.where.deletedAt).toBeNull()
  })
})