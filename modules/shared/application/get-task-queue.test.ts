// modules/shared/application/get-task-queue.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';

// Mock the tenant context BEFORE any imports
const mockRunWithTenantContext = vi.fn().mockImplementation(async (_ctx, fn) => fn());
vi.mock('@/lib/tenant-context', () => ({
  getTenantContext: vi.fn().mockReturnValue({
    scope: 'UNIT',
    unitId: 'unit-test-123',
    userId: 'user-test-456',
  }),
  runWithTenantContext: () => mockRunWithTenantContext(),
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
    mockRunWithTenantContext.mockClear();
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
    };

    const result = await getTaskQueueData(actor);

    expect(result.rows.length).toBeLessThanOrEqual(20);
    // 10+10+10+10 = 40, but limited to 20 by slice(0, 20)
    expect(result.rows.length).toBe(20);
  });
});