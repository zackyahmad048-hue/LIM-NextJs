// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, hydrateRoot, type Root } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'

const nav = vi.hoisted(() => ({ pathname: '/dashboard' }))
vi.mock('next/navigation', () => ({ usePathname: () => nav.pathname, useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }))
// jsdom tidak menjalankan animasi Motion (onAnimationComplete tidak
// pernah menyala), jadi tes memakai reduced motion: inert langsung dipasang.
vi.mock('motion/react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('motion/react')>()),
  useReducedMotion: () => true,
}))

import { SidebarShell, judulHalamanMobile } from './sidebar-shell'
import { SidebarNav } from './sidebar-nav'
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
  it('drawer memuat identitas akun dan tombol Keluar', async () => {
    const { container, root } = await mount()
    await act(async () => {
      tombolBuka(container).click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const drawer = document.querySelector('[data-slot="sheet-content"]')
    expect(drawer?.textContent).toContain('Ahmad Fauzi')
    expect(drawer?.querySelector('button[aria-label="Keluar"]')).toBeTruthy()
    await act(async () => root.unmount())
  })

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

  it('Ctrl+K dan Cmd+K membuka drawer dan memfokuskan pencarian menu', async () => {
    // jsdom memakai viewport 1024px; paksa cabang mobile seperti ponsel.
    const matchMediaAsli = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as typeof window.matchMedia
    const { container, root } = await mount()
    for (const init of [{ key: 'k', ctrlKey: true }, { key: 'K', metaKey: true }]) {
      await act(async () => {
        window.dispatchEvent(new KeyboardEvent('keydown', { ...init, bubbles: true }))
        await new Promise((resolve) => setTimeout(resolve, 0))
      })
      const trigger = tombolBuka(container)
      expect(trigger.getAttribute('aria-expanded')).toBe('true')
      expect(document.activeElement?.getAttribute('aria-label')).toBe('Cari menu')
      await act(async () => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        await new Promise((resolve) => setTimeout(resolve, 50))
      })
    }
    await act(async () => root.unmount())
    window.matchMedia = matchMediaAsli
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

  it('default-collapse: grup tanpa halaman aktif terlipat dan inert', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    const tombol = (teks: string) =>
      Array.from(document.querySelectorAll('[data-slot="sheet-content"] button')).find((b) =>
        b.textContent?.includes(teks),
      ) as HTMLButtonElement
    const panel = document.getElementById(tombol('CMS').getAttribute('aria-controls')!)
    expect(tombol('CMS').getAttribute('aria-expanded')).toBe('false')
    expect(panel?.hasAttribute('inert')).toBe(true)
    expect(panel?.querySelector('a')?.closest('[inert]')).toBeTruthy()
    // Buka: inert hilang, lalu lipat lagi: inert kembali.
    await act(async () => {
      tombol('CMS').click()
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    expect(document.getElementById(tombol('CMS').getAttribute('aria-controls')!)?.hasAttribute('inert')).toBe(false)
    await act(async () => {
      tombol('CMS').click()
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    expect(document.getElementById(tombol('CMS').getAttribute('aria-controls')!)?.hasAttribute('inert')).toBe(true)
    await act(async () => root.unmount())
  })

  it('grup yang dibuka pengguna dipulihkan dari localStorage', async () => {
    window.localStorage.setItem(
      'lim-sidebar-grup-terlipat',
      JSON.stringify({ CMS: false }),
    )
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    const tombolCMS = Array.from(document.querySelectorAll('[data-slot="sheet-content"] button')).find(
      (b) => b.textContent?.includes('CMS'),
    ) as HTMLButtonElement
    expect(tombolCMS.getAttribute('aria-expanded')).toBe('true')
    await act(async () => root.unmount())
    window.localStorage.clear()
  })

  it('hydrasi tanpa peringatan mismatch saat storage berisi lipatan', async () => {
    window.localStorage.setItem(
      'lim-sidebar-grup-terlipat',
      JSON.stringify({ 'Safari Ramadan': false }),
    )
    // Server dan render pertama klien sama: grup tidak aktif terlipat.
    const html = renderToStaticMarkup(<SidebarNav groups={GROUPS} variant="drawer" label="Menu" />)
    expect(html).toContain('aria-expanded="false"')

    const container = document.createElement('div')
    container.innerHTML = html
    document.body.appendChild(container)
    const kesalahan: unknown[] = []
    const spy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      kesalahan.push(args)
    })
    await act(async () => {
      hydrateRoot(container, <SidebarNav groups={GROUPS} variant="drawer" label="Menu" />, {
        onRecoverableError: (e: unknown) => kesalahan.push(e),
      })
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    spy.mockRestore()
    expect(kesalahan).toEqual([])
    // Setelah hidrasi + effect membaca storage, Safari Ramadan terbuka.
    const tombolSafari = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Safari Ramadan'),
    ) as HTMLButtonElement
    expect(tombolSafari.getAttribute('aria-expanded')).toBe('true')
    window.localStorage.clear()
  })

  it('status lipat tersimpan di localStorage dan grup berisi halaman aktif terbuka', async () => {
    nav.pathname = '/dashboard/safari/delegasi'
    window.localStorage.setItem(
      'lim-sidebar-grup-terlipat',
      JSON.stringify({ CMS: false }),
    )
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const tombol = (teks: string) =>
      Array.from(document.querySelectorAll('[data-slot="sheet-content"] button')).find((b) =>
        b.textContent?.includes(teks),
      ) as HTMLButtonElement
    expect(tombol('CMS').getAttribute('aria-expanded')).toBe('true')
    expect(tombol('Safari Ramadan').getAttribute('aria-expanded')).toBe('true')
    await act(async () => root.unmount())
    window.localStorage.clear()
    nav.pathname = '/dashboard'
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
    expect(judulGrup.getAttribute('aria-expanded')).toBe('false')
    await act(async () => {
      judulGrup.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(judulGrup.getAttribute('aria-expanded')).toBe('true')
    // Item tetap ada di DOM supaya pencarian/Tab tidak rusak.
    expect(document.querySelector('[data-slot="sheet-content"] a[href="/dashboard/safari/delegasi"]')).toBeTruthy()
    await act(async () => root.unmount())
  })

  it('pencarian rekursif menemukan anak dan menampilkan pesan bila kosong', async () => {
    const { container, root } = await mount()
    const trigger = tombolBuka(container)
    await act(async () => {
      trigger.click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const cari = document.querySelector<HTMLInputElement>('[data-slot="sheet-content"] input[aria-label="Cari menu"]')!
    await act(async () => {
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
      setValue.call(cari, 'tidak-ada')
      cari.dispatchEvent(new Event('input', { bubbles: true }))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(document.querySelector('[data-slot="sheet-content"] [role="status"]')?.textContent).toContain('Tidak ada menu yang cocok')

    // Kunci anak pada grup yang terlipat: harus tetap tampil saat mencari.
    const groupsAnak: NavGroup[] = [{
      label: 'Program',
      items: [{
        href: '/dashboard/safari',
        label: 'Safari Ramadan',
        icon: 'safari',
        match: '/dashboard/safari',
        exact: false,
        children: [{ href: '/dashboard/safari/sidak', label: 'Sidak', icon: 'safari', match: '/dashboard/safari/sidak', exact: false }],
      }],
    }]
    const cari2 = document.createElement('div')
    document.body.appendChild(cari2)
    const root2 = createRoot(cari2)
    await act(async () => {
      root2.render(<SidebarNav groups={groupsAnak} variant="drawer" label="Menu" paksaBuka />)
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(cari2.querySelector('a[href="/dashboard/safari/sidak"]')).toBeTruthy()
    await act(async () => root2.unmount())
    await act(async () => root.unmount())
  })
})

describe('top bar mobile & kelas navigasi', () => {
  it('top bar mobile memuat hamburger dan judul halaman', async () => {
    nav.pathname = '/dashboard'
    const { container, root } = await mount()
    const header = container.querySelector('[data-slot="mobile-topbar"]')
    expect(header).toBeTruthy()
    expect(header?.querySelector('button[aria-label="Buka menu navigasi"]')).toBeTruthy()
    expect(header?.textContent).toContain('Beranda')
    await act(async () => root.unmount())
  })

  it('judul halaman mengikuti menu aktif peran', () => {
    expect(judulHalamanMobile('/dashboard', GROUPS)).toBe('Beranda')
    expect(judulHalamanMobile('/dashboard/safari/delegasi', GROUPS)).toBe('Delegasi & Panitia')
    // Route tidak dikenal: jangan kembali ke label generik "Dashboard".
    expect(judulHalamanMobile('/dashboard/tidak-ada', GROUPS)).toBe('Beranda')
  })

  it('item drawer rata kiri dan target sentuh 44px di drawer maupun rail', () => {
    const groups: NavGroup[] = [
      {
        label: 'Safari Ramadan',
        items: [
          {
            href: '/dashboard/safari',
            label: 'Safari Ramadan',
            icon: 'safari',
            match: '/dashboard/safari',
            exact: false,
            children: [
              { href: '/dashboard/safari/jurnal', label: 'Jurnal', icon: 'safari', match: '/dashboard/safari/jurnal', exact: false },
            ],
          },
        ],
      },
    ]
    for (const variant of ['drawer', 'rail'] as const) {
      const container = document.createElement('div')
      container.innerHTML = renderToStaticMarkup(<SidebarNav groups={groups} variant={variant} label="Menu" />)
      document.body.appendChild(container)
      const links = Array.from(container.querySelectorAll('a'))
      expect(links.length).toBeGreaterThan(0)
      for (const link of links) {
        expect(link.className, variant).toContain('justify-start')
        expect(link.className, variant).toContain('min-h-11')
        expect(link.className, variant).not.toContain('justify-between')
        expect(link.className, variant).not.toContain('min-h-10')
      }
      expect(container.querySelector('svg.ml-auto')).toBeTruthy()
      container.remove()
    }
  })
})
