// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

vi.mock('next/navigation', () => ({ usePathname: () => '/dashboard', useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }))

import { SidebarShell } from './sidebar-shell'
import type { NavGroup } from './nav-config'

const GROUPS: NavGroup[] = [
  {
    label: 'Safari Ramadan',
    items: [
      { href: '/dashboard/safari', label: 'Ringkasan', icon: 'safari', match: '/dashboard/safari', exact: true },
      { href: '/dashboard/safari/delegasi', label: 'Delegasi', icon: 'safari', match: '/dashboard/safari/delegasi', exact: false },
    ],
  },
  {
    label: 'CMS',
    items: [{ href: '/dashboard/cms/artikel', label: 'Artikel', icon: 'cms', match: '/dashboard/cms/artikel', exact: false }],
  },
]

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount() {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<SidebarShell groups={GROUPS} accountGroups={[]} userName="Ahmad Fauzi" role="OWNER" />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

function tombolBuka(container: HTMLElement) {
  return Array.from(container.querySelectorAll('button')).find((b) =>
    b.getAttribute('aria-label') === 'Buka menu navigasi',
  ) as HTMLButtonElement
}

describe('SidebarShell drawer mobile', () => {
  it('trigger punya aria-label; drawer membuka lewat trigger', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    expect(trigger).toBeTruthy()
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    // Base UI trigger meneruskan aria-expanded/aria-controls/aria-haspopup.
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(document.querySelector('[data-slot="sheet-content"]')).toBeTruthy()
    await act(async () => root.unmount())
  })

  it('Escape menutup drawer dan fokus kembali ke trigger', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    expect(document.querySelector('[data-slot="sheet-content"]')).toBeNull()
    expect(document.activeElement).toBe(trigger)
    await act(async () => root.unmount())
  })

  it('memilih menu menutup drawer', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const link = Array.from(document.querySelectorAll('[data-slot="sheet-content"] a')).find((a) =>
      a.getAttribute('href') === '/dashboard/safari/delegasi',
    ) as HTMLAnchorElement
    expect(link).toBeTruthy()
    await act(async () => {
      link.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    await act(async () => root.unmount())
  })

  it('grup menu bisa dilipat (aria-expanded berganti) dan item tidak hilang dari daftar', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const judulGrup = Array.from(document.querySelectorAll('[data-slot="sheet-content"] button')).find(
      (b) => b.textContent?.includes('Safari Ramadan'),
    ) as HTMLButtonElement
    expect(judulGrup.getAttribute('aria-expanded')).toBe('true')
    await act(async () => {
      judulGrup.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(judulGrup.getAttribute('aria-expanded')).toBe('false')
    // Item masih ada di DOM (hanya animasi tinggi) supaya pencarian/Tab tidak rusak.
    expect(document.querySelector('[data-slot="sheet-content"] a[href="/dashboard/safari/delegasi"]')).toBeTruthy()
    await act(async () => root.unmount())
  })
})
