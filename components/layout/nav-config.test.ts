// components/layout/nav-config.test.ts
import { describe, it, expect } from 'vitest'
import { getNavGroups } from '@/components/layout/nav-config'

describe('getNavGroups', () => {
  describe('group labels', () => {
    it('should have correct group names per reference', () => {
      const ownerGroups = getNavGroups('OWNER')
      const labels = ownerGroups.map((g) => g.label)

      expect(labels).toContain('Utama')
      expect(labels).toContain('SEKRETARIAT')
      expect(labels).toContain('PROGRAM LAPANGAN')
      expect(labels).toContain('DAKWAH & PUBLIKASI')
    })

    it('should not show empty groups', () => {
      // Role with no permissions should result in minimal groups
      const guestGroups = getNavGroups('GURU_BANTU')
      expect(guestGroups.length).toBeGreaterThan(0)
      expect(guestGroups.every((g) => g.items.length > 0)).toBe(true)
    })
  })

  describe('Wajib Khidmah sub-items', () => {
    it('should show Wajib Khidmah sub-items under PROGRAM LAPANGAN', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'PROGRAM LAPANGAN')

      expect(programGroup).toBeDefined()

      const wajibKhidmahLabels = programGroup!.items.map((i) => i.label)
      expect(wajibKhidmahLabels).toContain('Penugasan')
      expect(wajibKhidmahLabels).toContain('Laporan mingguan')
      expect(wajibKhidmahLabels).toContain('Cross-check')
      expect(wajibKhidmahLabels).toContain('Evaluasi')
    })

    it('should show Safari Ramadan and Daerah Binaan under PROGRAM LAPANGAN', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'PROGRAM LAPANGAN')

      const labels = programGroup!.items.map((i) => i.label)
      expect(labels).toContain('Safari Ramadan')
      expect(labels).toContain('Pesantren Ramadan')
      expect(labels).toContain('Daerah Binaan')
    })
  })

  describe('permission filtering', () => {
    it('should hide persuratan from role without permission', () => {
      const groups = getNavGroups('GURU_BANTU')
      const sekretariat = groups.find((g) => g.label === 'SEKRETARIAT')

      // GURU_BANTU has no persuratan access, so SEKRETARIAT group is not shown at all
      expect(sekretariat).toBeUndefined()
    })

    it('should show persuratan for role with permission', () => {
      const groups = getNavGroups('OWNER')
      const sekretariat = groups.find((g) => g.label === 'SEKRETARIAT')

      expect(sekretariat?.items.some((i) => i.label === 'Persuratan')).toBe(true)
    })

    it('should hide Safari Ramadan for role without safari permission', () => {
      const groups = getNavGroups('GURU_BANTU')
      const programGroup = groups.find((g) => g.label === 'PROGRAM LAPANGAN')

      expect(programGroup?.items.some((i) => i.label === 'Safari Ramadan')).toBe(false)
    })

    it('should show all PROGRAM LAPANGAN items to OWNER', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'PROGRAM LAPANGAN')

      expect(programGroup).toBeDefined()
      const labels = programGroup!.items.map((i) => i.label)
      expect(labels).toContain('Penugasan')
      expect(labels).toContain('Laporan mingguan')
      expect(labels).toContain('Cross-check')
      expect(labels).toContain('Evaluasi')
      expect(labels).toContain('Safari Ramadan')
      expect(labels).toContain('Pesantren Ramadan')
      expect(labels).toContain('Daerah Binaan')
    })
  })

  describe('Wajib Khidmah items match parent when active', () => {
    it('should have match prefix for all Wajib Khidmah sub-items', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'PROGRAM LAPANGAN')

      const wajibItemLabels = ['Penugasan', 'Laporan mingguan', 'Cross-check', 'Evaluasi']
      const wajibItems = programGroup!.items.filter((i) => wajibItemLabels.includes(i.label))

      for (const item of wajibItems) {
        expect(item.match).toMatch(/^\/dashboard\/wajib-khidmah/)
      }
    })
  })

  describe('badge mapping', () => {
    it('should hide badge when count is undefined', () => {
      const groups = getNavGroups('OWNER', {})
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      
      expect(ringkasanItem?.badge).toBeUndefined()
    })

    it('should show badge when count is positive number', () => {
      const groups = getNavGroups('OWNER', { taskQueue: 5 })
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      
      expect(ringkasanItem?.badge).toBe(5)
    })

    it('should hide badge when count is zero', () => {
      const groups = getNavGroups('OWNER', { taskQueue: 0, letters: 0, safari: 0, dakwah: 0 })
      
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem?.badge).toBeUndefined()
      
      const persuratanItem = groups.find((g) => g.label === 'SEKRETARIAT')?.items.find((i) => i.label === 'Persuratan')
      expect(persuratanItem?.badge).toBeUndefined()
      
      const safariItem = groups.find((g) => g.label === 'PROGRAM LAPANGAN')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBeUndefined()
      
      const dakwahItem = groups.find((g) => g.label === 'DAKWAH & PUBLIKASI')?.items.find((i) => i.label === 'Dakwah Digital')
      expect(dakwahItem?.badge).toBeUndefined()
    })

    it('should show badges for all configured items when counts exist', () => {
      const groups = getNavGroups('OWNER', {
        taskQueue: 10,
        letters: 3,
        safari: 2,
        dakwah: 5,
      })
      
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem?.badge).toBe(10)
      
      const persuratanItem = groups.find((g) => g.label === 'SEKRETARIAT')?.items.find((i) => i.label === 'Persuratan')
      expect(persuratanItem?.badge).toBe(3)
      
      const safariItem = groups.find((g) => g.label === 'PROGRAM LAPANGAN')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBe(2)
      
      const dakwahItem = groups.find((g) => g.label === 'DAKWAH & PUBLIKASI')?.items.find((i) => i.label === 'Dakwah Digital')
      expect(dakwahItem?.badge).toBe(5)
    })
  })
})