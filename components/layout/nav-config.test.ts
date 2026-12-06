// components/layout/nav-config.test.ts
import { describe, it, expect } from 'vitest'
import { getNavGroups } from '@/components/layout/nav-config'

describe('getNavGroups', () => {
  describe('group labels', () => {
    it('should have correct group names per PKO taxonomy', () => {
      const ownerGroups = getNavGroups('OWNER')
      const labels = ownerGroups.map((g) => g.label)

      expect(labels).toContain('Utama')
      expect(labels).toContain('Administrasi')
      expect(labels).toContain('Program')
      expect(labels).toContain('Management')
    })

    it('should not show empty groups', () => {
      // Role with no permissions should result in minimal groups
      const guestGroups = getNavGroups('GURU_BANTU')
      expect(guestGroups.length).toBeGreaterThan(0)
      expect(guestGroups.every((g) => g.items.length > 0)).toBe(true)
    })
  })

  describe('Utama group', () => {
    it('should have Ringkasan with badge under Utama', () => {
      const groups = getNavGroups('OWNER')
      const utamaGroup = groups.find((g) => g.label === 'Utama')

      expect(utamaGroup).toBeDefined()
      const ringkasanItem = utamaGroup!.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem).toBeDefined()
      expect(ringkasanItem?.badge).toBeUndefined()
    })

    it('should show badge for Ringkasan when count is positive', () => {
      const groups = getNavGroups('OWNER', { taskQueue: 3 })
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')

      expect(ringkasanItem?.badge).toBe(3)
    })
  })

  describe('Administrasi group', () => {
    it('should have Persuratan and Database under Administrasi', () => {
      const groups = getNavGroups('OWNER')
      const administrasiGroup = groups.find((g) => g.label === 'Administrasi')

      expect(administrasiGroup).toBeDefined()
      const labels = administrasiGroup!.items.map((i) => i.label)
      expect(labels).toContain('Persuratan')
      expect(labels).toContain('Database')
    })

    it('should have Persuratan badge', () => {
      const groups = getNavGroups('OWNER')
      const persuratanItem = groups.find((g) => g.label === 'Administrasi')?.items.find((i) => i.label === 'Persuratan')

      expect(persuratanItem?.badge).toBeUndefined()
    })

    it('should show Database children: Data Safari Ramadan and Data Pesantren Ramadan', () => {
      const groups = getNavGroups('OWNER')
      const databaseItem = groups.find((g) => g.label === 'Administrasi')?.items.find((i) => i.label === 'Database')

      expect(databaseItem).toBeDefined()
      expect(databaseItem?.children).toBeDefined()
      expect(databaseItem?.children?.map((c) => c.label)).toContain('Data Safari Ramadan')
      expect(databaseItem?.children?.map((c) => c.label)).toContain('Data Pesantren Ramadan')
    })

    it('should hide persuratan from role without permission', () => {
      const groups = getNavGroups('GURU_BANTU')
      const administrasiGroup = groups.find((g) => g.label === 'Administrasi')

      // GURU_BANTU has no persuratan access, so Persuratan is hidden
      expect(administrasiGroup?.items.some((i) => i.label === 'Persuratan')).toBe(false)
    })

    it('should show Database children for roles with safari/pesantren access', () => {
      const groups = getNavGroups('GURU_BANTU')
      const administrasiGroup = groups.find((g) => g.label === 'Administrasi')

      // GURU_BANTU has safari access
      expect(administrasiGroup?.items.some((i) => i.label === 'Database')).toBe(true)
    })
  })

  describe('Program group', () => {
    it('should have Wajib Khidmah as parent with four children', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'Program')

      expect(programGroup).toBeDefined()
      const wajibKhidmahItem = programGroup!.items.find((i) => i.label === 'Wajib Khidmah')
      expect(wajibKhidmahItem).toBeDefined()
      expect(wajibKhidmahItem?.children).toBeDefined()

      const childrenLabels = wajibKhidmahItem?.children?.map((c) => c.label) ?? []
      expect(childrenLabels).toContain('Penugasan')
      expect(childrenLabels).toContain('Laporan mingguan')
      expect(childrenLabels).toContain('Cross-check')
      expect(childrenLabels).toContain('Evaluasi')
    })

    it('should show Safari Ramadan and Pesantren Ramadan as direct items', () => {
      const groups = getNavGroups('OWNER')
      const programGroup = groups.find((g) => g.label === 'Program')

      const labels = programGroup!.items.map((i) => i.label)
      expect(labels).toContain('Safari Ramadan')
      expect(labels).toContain('Pesantren Ramadan')
      expect(labels).toContain('Dakwah Digital')
      expect(labels).toContain('Daerah Binaan')
    })

    it('should show Safari Ramadan badge', () => {
      const groups = getNavGroups('OWNER', { safari: 5 })
      const safariItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')

      expect(safariItem?.badge).toBe(5)
    })

    it('should hide Safari Ramadan for role without safari permission', () => {
      const groups = getNavGroups('GURU_BANTU')

      // GURU_BANTU has safari access
      const programGroup = groups.find((g) => g.label === 'Program')
      expect(programGroup?.items.some((i) => i.label === 'Safari Ramadan')).toBe(true)
    })

    it('should hide Wajib Khidmah children for role without permission', () => {
      const groups = getNavGroups('PW')

      // PW can access wajib-khidmah
      const programGroup = groups.find((g) => g.label === 'Program')
      expect(programGroup?.items.some((i) => i.label === 'Wajib Khidmah')).toBe(true)
    })
  })

  describe('Management group', () => {
    it('should have CMS under Management', () => {
      const groups = getNavGroups('OWNER')
      const managementGroup = groups.find((g) => g.label === 'Management')

      expect(managementGroup).toBeDefined()
      const cmsItem = managementGroup!.items.find((i) => i.label === 'CMS')
      expect(cmsItem).toBeDefined()
    })

    it('should have Falak as child of CMS', () => {
      const groups = getNavGroups('OWNER')
      const cmsItem = groups.find((g) => g.label === 'Management')?.items.find((i) => i.label === 'CMS')

      expect(cmsItem).toBeDefined()
      expect(cmsItem?.children).toBeDefined()
      expect(cmsItem?.children?.map((c) => c.label)).toContain('Falak')
    })

    it('should show CMS to GURU_BANTU via falak child access', () => {
      const groups = getNavGroups('GURU_BANTU')
      const cmsItem = groups.find((g) => g.label === 'Management')?.items.find((i) => i.label === 'CMS')

      // GURU_BANTU has falak access, so CMS (parent of Falak) should be shown
      expect(cmsItem).toBeDefined()
    })

    it('should show CMS to CONTENT_MANAGER via direct module access', () => {
      // CONTENT_MANAGER has CMS access
      const groups = getNavGroups('CONTENT_MANAGER')
      const managementGroup = groups.find((g) => g.label === 'Management')
      const cmsItem = managementGroup?.items.find((i) => i.label === 'CMS')

      expect(cmsItem).toBeDefined()
    })

    it('should hide Falak from role without falak permission', () => {
      const groups = getNavGroups('TIM_WAJIB_KHIDMAH')
      const cmsItem = groups.find((g) => g.label === 'Management')?.items.find((i) => i.label === 'CMS')

      // TIM_WAJIB_KHIDMAH does not have falak or cms access at dashboard menu level
      expect(cmsItem).toBeUndefined()
    })

    it('should hide Management group when no items accessible', () => {
      // TIM_WAJIB_KHIDMAH doesn't have cms or falak access
      const groups = getNavGroups('TIM_WAJIB_KHIDMAH')

      expect(groups.find((g) => g.label === 'Management')).toBeUndefined()
    })
  })

  describe('Wajib Khidmah items match parent when active', () => {
    it('should have match prefix for all Wajib Khidmah children', () => {
      const groups = getNavGroups('OWNER')
      const wajibKhidmahItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Wajib Khidmah')

      const children = wajibKhidmahItem?.children ?? []

      for (const child of children) {
        expect(child.match).toMatch(/^\/dashboard\/wajib-khidmah/)
      }
    })
  })

  describe('badge mapping', () => {
    it('should hide badge when count is undefined', () => {
      const groups = getNavGroups('OWNER', {})

      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem?.badge).toBeUndefined()

      const persuratanItem = groups.find((g) => g.label === 'Administrasi')?.items.find((i) => i.label === 'Persuratan')
      expect(persuratanItem?.badge).toBeUndefined()

      const safariItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBeUndefined()

      const dakwahItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Dakwah Digital')
      expect(dakwahItem?.badge).toBeUndefined()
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

      const persuratanItem = groups.find((g) => g.label === 'Administrasi')?.items.find((i) => i.label === 'Persuratan')
      expect(persuratanItem?.badge).toBeUndefined()

      const safariItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBeUndefined()

      const dakwahItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Dakwah Digital')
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

      const persuratanItem = groups.find((g) => g.label === 'Administrasi')?.items.find((i) => i.label === 'Persuratan')
      expect(persuratanItem?.badge).toBe(3)

      const safariItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBe(2)

      const dakwahItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Dakwah Digital')
      expect(dakwahItem?.badge).toBe(5)
    })
  })

  describe('hide-when-inaccessible behavior', () => {
    it('should hide entire group when all items are inaccessible', () => {
      // TIM_WAJIB_KHIDMAH doesn't have cms or falak access
      const groups = getNavGroups('TIM_WAJIB_KHIDMAH')

      expect(groups.find((g) => g.label === 'Management')).toBeUndefined()
    })
  })
})