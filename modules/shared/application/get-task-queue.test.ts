// modules/shared/application/get-task-queue.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';

// Mock the tenant context BEFORE any imports
const mockGetTenantContext = vi.fn().mockReturnValue({
  scope: 'UNIT',
  unitId: 'unit-test-123',
  userId: 'user-test-456',
});
vi.mock('@/lib/tenant-context', () => ({
  getTenantContext: () => mockGetTenantContext(),
}));

// Mock prisma client
const mockPrisma = {
  letter: {
    findMany: vi.fn().mockResolvedValue([]),
  },
  evaluasiKasus: {
    findMany: vi.fn().mockResolvedValue([]),
  },
  kontenDakwah: {
    findMany: vi.fn().mockResolvedValue([]),
  },
  approvalJurnal: {
    findMany: vi.fn().mockResolvedValue([]),
  },
};
vi.mock('@/lib/prisma', () => ({
  prisma: mockPrisma,
}));

describe('getTaskQueueData', () => {
  beforeEach(() => {
    // Reset all mocks
    mockGetTenantContext.mockReturnValue({
      scope: 'UNIT',
      unitId: 'unit-test-123',
      userId: 'user-test-456',
    });
    mockPrisma.letter.findMany.mockClear().mockResolvedValue([]);
    mockPrisma.evaluasiKasus.findMany.mockClear().mockResolvedValue([]);
    mockPrisma.kontenDakwah.findMany.mockClear().mockResolvedValue([]);
    mockPrisma.approvalJurnal.findMany.mockClear().mockResolvedValue([]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns task queue data structure', async () => {
    const { getTaskQueueData } = await import('./get-task-queue');

    const actor = {
      id: 'user-test-123',
      role: 'OWNER' as const,
      accountType: 'PERSONAL' as const,
      unitId: null,
    };

    const result = await getTaskQueueData(actor);

    expect(result).toHaveProperty('rows');
    expect(Array.isArray(result.rows)).toBe(true);
  });

  it('filters Safari task rows by allowed roles only', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([]);
    mockPrisma.approvalJurnal.findMany.mockResolvedValue([]);

    const { getTaskQueueData } = await import('./get-task-queue');

    // Non-admin role should not see safari jurnal pending approval
    const actor = {
      id: 'user-test-123',
      role: 'GURU_BANTU' as const,
      accountType: 'PERSONAL' as const,
      unitId: null,
    };

    const result = await getTaskQueueData(actor);

    // Safari rows should be empty for GURU_BANTU role
    const safariRows = result.rows.filter((r) => r.module === 'safari');
    expect(safariRows).toHaveLength(0);
    expect(mockPrisma.approvalJurnal.findMany).not.toHaveBeenCalled();
  });

  it('includes Safari task rows for ADMIN_BIDANG_SAFARI role', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([]);
    mockPrisma.approvalJurnal.findMany.mockResolvedValue([]);

    const { getTaskQueueData } = await import('./get-task-queue');

    const actor = {
      id: 'user-test-123',
      role: 'ADMIN_BIDANG_SAFARI' as const,
      accountType: 'PERSONAL' as const,
      unitId: null,
    };

    await getTaskQueueData(actor);

    // OWNER and ADMIN_BIDANG_SAFARI should see safari rows
    expect(mockPrisma.approvalJurnal.findMany).toHaveBeenCalled();
  });

  it('limits total rows to 20', async () => {
    // Mock many rows
    mockPrisma.letter.findMany.mockResolvedValue(Array(10).fill(null).map((_, i) => ({
      id: `l${i}`,
      perihal: `Letter ${i}`,
      status: 'REVIEW',
      createdAt: new Date(),
    })));
    mockPrisma.evaluasiKasus.findMany.mockResolvedValue(Array(10).fill(null).map((_, i) => ({
      id: `e${i}`,
      judulMasalah: `Evaluasi ${i}`,
      tingkatKeparahan: 'RINGAN' as const,
      createdAt: new Date(),
    })));
    mockPrisma.kontenDakwah.findMany.mockResolvedValue(Array(10).fill(null).map((_, i) => ({
      id: `k${i}`,
      judul: `Konten ${i}`,
      jenisKonten: 'WEBINAR' as const,
      createdAt: new Date(),
    })));
    mockPrisma.approvalJurnal.findMany.mockResolvedValue(Array(10).fill(null).map((_, i) => ({
      id: `a${i}`,
      delegasiId: `d${i}`,
      createdAt: new Date(),
    })));

    const { getTaskQueueData } = await import('./get-task-queue');

    const actor = {
      id: 'user-test-123',
      role: 'OWNER' as const,
      accountType: 'PERSONAL' as const,
      unitId: null,
    };

    const result = await getTaskQueueData(actor);

    expect(result.rows.length).toBeLessThanOrEqual(20);
    // 10+10+10+10 = 40, but limited to 20 by slice(0, 20)
    expect(result.rows.length).toBe(20);
  });

  // Organization isolation tests
  // Tests verify that tenant context (from session) is used to scope queries
  describe('organization isolation', () => {
    it('applies tenant context unitId to letter query', async () => {
      mockPrisma.letter.findMany.mockResolvedValue([]);
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-1',
        userId: 'user-test-456',
      });

      const { getTaskQueueData } = await import('./get-task-queue');

      const actor = {
        id: 'user-test-123',
        role: 'OWNER' as const,
        accountType: 'PERSONAL' as const,
        unitId: null, // Actor's unitId is not used; tenant context is
      };

      await getTaskQueueData(actor);

      const callArgs = mockPrisma.letter.findMany.mock.calls[0][0];
      // Tenant context's unitId is applied, not actor's
      expect(callArgs.where.unitId).toBe('unit-org-1');
    });

    it('applies tenant context unitId to Safari query via nested relation', async () => {
      mockPrisma.letter.findMany.mockResolvedValue([]);
      mockPrisma.approvalJurnal.findMany.mockResolvedValue([]);
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-2',
        userId: 'user-test-456',
      });

      const { getTaskQueueData } = await import('./get-task-queue');

      const actor = {
        id: 'user-test-123',
        role: 'OWNER' as const,
        accountType: 'PERSONAL' as const,
        unitId: null,
      };

      await getTaskQueueData(actor);

      const callArgs = mockPrisma.approvalJurnal.findMany.mock.calls[0][0];
      // Tenant context's unitId is applied via nested relation
      expect(callArgs.where.delegasi.unitId).toBe('unit-org-2');
    });

    it('two organizations cannot share letter data (different tenant contexts)', async () => {
      mockPrisma.letter.findMany.mockResolvedValue([
        { id: 'l1', perihal: 'Letter Org 1', status: 'REVIEW', createdAt: new Date() },
      ]);
      mockPrisma.evaluasiKasus.findMany.mockResolvedValue([]);
      mockPrisma.kontenDakwah.findMany.mockResolvedValue([]);
      mockPrisma.approvalJurnal.findMany.mockResolvedValue([]);

      const { getTaskQueueData } = await import('./get-task-queue');

      // Query for Org 1 - tenant context returns unit-org-1
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-1',
        userId: 'user-org1',
      });

      const actorOrg1 = {
        id: 'user-org1',
        role: 'PW' as const,
        accountType: 'PERSONAL' as const,
        unitId: null,
      };

      await getTaskQueueData(actorOrg1);
      const org1CallArgs = mockPrisma.letter.findMany.mock.calls[0][0];
      expect(org1CallArgs.where.unitId).toBe('unit-org-1');
      expect(org1CallArgs.where.unitId).not.toBe('unit-org-2');

      // Query for Org 2 - tenant context returns unit-org-2
      mockPrisma.letter.findMany.mockClear().mockResolvedValue([
        { id: 'l2', perihal: 'Letter Org 2', status: 'REVIEW', createdAt: new Date() },
      ]);
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-2',
        userId: 'user-org2',
      });

      const actorOrg2 = {
        id: 'user-org2',
        role: 'PW' as const,
        accountType: 'PERSONAL' as const,
        unitId: null,
      };

      await getTaskQueueData(actorOrg2);
      const org2CallArgs = mockPrisma.letter.findMany.mock.calls[0][0];
      expect(org2CallArgs.where.unitId).toBe('unit-org-2');

      // Verify different unitId filters were applied
      expect(org1CallArgs.where.unitId).not.toBe(org2CallArgs.where.unitId);
    });

    it('two organizations cannot share Safari jurnal data (different tenant contexts)', async () => {
      mockPrisma.letter.findMany.mockResolvedValue([]);
      mockPrisma.approvalJurnal.findMany.mockResolvedValue([
        { id: 'a1', delegasiId: 'd1', createdAt: new Date() },
      ]);

      const { getTaskQueueData } = await import('./get-task-queue');

      // Query for Org 1 - tenant context returns unit-org-1
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-1',
        userId: 'user-org1',
      });

      const actorOrg1 = {
        id: 'user-org1',
        role: 'OWNER' as const, // OWNER can see Safari
        accountType: 'PERSONAL' as const,
        unitId: null,
      };

      await getTaskQueueData(actorOrg1);
      const org1CallArgs = mockPrisma.approvalJurnal.findMany.mock.calls[0][0];
      expect(org1CallArgs.where.delegasi.unitId).toBe('unit-org-1');

      // Query for Org 2 - tenant context returns unit-org-2
      mockPrisma.approvalJurnal.findMany.mockClear().mockResolvedValue([
        { id: 'a2', delegasiId: 'd2', createdAt: new Date() },
      ]);
      mockGetTenantContext.mockReturnValue({
        scope: 'UNIT',
        unitId: 'unit-org-2',
        userId: 'user-org2',
      });

      const actorOrg2 = {
        id: 'user-org2',
        role: 'OWNER' as const,
        accountType: 'PERSONAL' as const,
        unitId: null,
      };

      await getTaskQueueData(actorOrg2);
      const org2CallArgs = mockPrisma.approvalJurnal.findMany.mock.calls[0][0];
      expect(org2CallArgs.where.delegasi.unitId).toBe('unit-org-2');

      // Verify different unitId filters were applied
      expect(org1CallArgs.where.delegasi.unitId).not.toBe(org2CallArgs.where.delegasi.unitId);
    });
  });
});