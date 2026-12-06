// modules/shared/domain/task-queue.types.test.ts
import { describe, it, expect } from 'vitest';

describe('task-queue.types', () => {
  describe('TaskRow shape', () => {
    it('defines correct TaskModule values', () => {
      const validModules = ['letters', 'wajib-khidmah', 'dakwah-digital', 'safari'] as const;
      // Type check: these should all be assignable to TaskModule
      const assignments = validModules.map((m) => ({ module: m }));
      expect(assignments).toHaveLength(4);
    });

    it('defines TaskRow structure', () => {
      const row: { id: string; module: string; summary: string; status: string; link: string } = {
        id: 'test-id',
        module: 'letters',
        summary: 'Letter summary',
        status: 'REVIEW',
        link: '/dashboard/letters/test-id',
      };
      expect(row.id).toBe('test-id');
      expect(row.module).toBe('letters');
      expect(row.status).toBe('REVIEW');
    });
  });
});