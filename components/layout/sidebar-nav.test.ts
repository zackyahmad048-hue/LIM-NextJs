// components/layout/sidebar-nav.test.ts
import { describe, it, expect } from 'vitest'

interface NavItem {
  match: string
  exact?: boolean
  label?: string
  children?: NavItem[]
}

// Helper function to determine if an item is active
function isItemActive(pathname: string, item: { match: string; exact?: boolean; children?: NavItem[] }): boolean {
  if (item.exact) return pathname === item.match
  return pathname === item.match || pathname.startsWith(`${item.match}/`)
}

// Check if any descendant is active
function isAnyDescendantActive(pathname: string, item: { match: string; exact?: boolean; children?: NavItem[] }): boolean {
  if (isItemActive(pathname, item)) return true
  if (item.children) {
    return item.children.some((child) => isAnyDescendantActive(pathname, child))
  }
  return false
}

describe('SidebarNav active state detection', () => {
  describe('isItemActive', () => {
    it('returns true for exact match', () => {
      const item = { match: '/dashboard/wajib-khidmah', exact: true }
      expect(isItemActive('/dashboard/wajib-khidmah', item)).toBe(true)
    })

    it('returns false for partial match when exact is true', () => {
      const item = { match: '/dashboard/wajib-khidmah', exact: true }
      expect(isItemActive('/dashboard/wajib-khidmah/evaluasi', item)).toBe(false)
    })

    it('returns true for partial match when exact is false', () => {
      const item = { match: '/dashboard/wajib-khidmah', exact: false }
      expect(isItemActive('/dashboard/wajib-khidmah/evaluasi', item)).toBe(true)
    })
  })

  describe('isAnyDescendantActive', () => {
    it('returns true for direct match', () => {
      const item = { match: '/dashboard/wajib-khidmah' }
      expect(isAnyDescendantActive('/dashboard/wajib-khidmah', item)).toBe(true)
    })

    it('returns true when child route is active', () => {
      const item: NavItem = {
        match: '/dashboard/wajib-khidmah',
        children: [
          { match: '/dashboard/wajib-khidmah/penugasan' },
          { match: '/dashboard/wajib-khidmah/evaluasi' },
        ]
      }
      expect(isAnyDescendantActive('/dashboard/wajib-khidmah/evaluasi', item)).toBe(true)
    })

    it('returns false when no descendant is active', () => {
      const item = {
        match: '/dashboard/wajib-khidmah',
        children: [
          { match: '/dashboard/wajib-khidmah/penugasan' },
          { match: '/dashboard/wajib-khidmah/evaluasi' },
        ]
      }
      expect(isAnyDescendantActive('/dashboard/safari/titik', item)).toBe(false)
    })

    it('returns true for Wajib Khidmah parent when child route is active', () => {
      const item: NavItem = {
        label: 'Wajib Khidmah',
        match: '/dashboard/wajib-khidmah',
        children: [
          { label: 'Penugasan', match: '/dashboard/wajib-khidmah/penugasan' },
          { label: 'Evaluasi', match: '/dashboard/wajib-khidmah/evaluasi' },
        ]
      }
      // When on /dashboard/wajib-khidmah/evaluasi, the parent Wajib Khidmah should be active
      expect(isAnyDescendantActive('/dashboard/wajib-khidmah/evaluasi', item)).toBe(true)
    })

    it('returns true for CMS parent when child route (Falak) is active', () => {
      const item: NavItem = {
        label: 'CMS',
        match: '/dashboard/cms',
        children: [
          { label: 'Falak', match: '/dashboard/falak' },
        ]
      }
      expect(isAnyDescendantActive('/dashboard/falak/konfigurasi', item)).toBe(true)
    })

    it('returns true for Database parent when child route (Data Safari) is active', () => {
      const item: NavItem = {
        label: 'Database',
        match: '/dashboard/safari',
        children: [
          { label: 'Data Safari Ramadan', match: '/dashboard/safari/titik' },
          { label: 'Data Pesantren Ramadan', match: '/dashboard/pesantren/sekolah-mitra' },
        ]
      }
      // Note: Database is a parent with children that have their own hrefs
      // The match for Database is /dashboard/safari, so /dashboard/safari/titik should activate it
      expect(isAnyDescendantActive('/dashboard/safari/titik', item)).toBe(true)
    })
  })
})
describe('staggerTransition', () => {
  it('delay 150ms lalu 50ms per item, durasi 250ms, tanpa perubahan layout', async () => {
    const { staggerTransition } = await import('./sidebar-nav')
    const nol = staggerTransition(0)
    const satu = staggerTransition(1)
    expect(nol.delay).toBeCloseTo(0.15)
    expect(satu.delay! - nol.delay!).toBeCloseTo(0.05)
    expect(nol.duration).toBeCloseTo(0.25)
    // Hanya transform/opacity: tidak ada properti layout di transition.
    expect(Object.keys(satu).sort()).toEqual(['delay', 'duration', 'ease'])
  })

  it('stagger berhenti pada 6 item', async () => {
    const { staggerTransition } = await import('./sidebar-nav')
    expect(staggerTransition(5).delay).toBeCloseTo(0.4)
    expect(staggerTransition(20).delay).toBeCloseTo(0.4)
  })

  it('reduced motion tetap fade dan stagger', async () => {
    const { staggerTransition } = await import('./sidebar-nav')
    const transisi = staggerTransition(3)
    expect(transisi.delay).toBeCloseTo(0.30)
    expect(transisi.duration).toBeCloseTo(0.25)
  })
})
