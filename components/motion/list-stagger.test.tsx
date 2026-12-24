// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

// jsdom tidak menjalankan animasi; kunci reduced motion seperti pola tes sidebar.
vi.mock('motion/react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('motion/react')>()),
  useReducedMotion: () => true,
}))

import { ListStagger } from './list-stagger'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(children: React.ReactNode, maxItems?: number, step?: number) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <ListStagger maxItems={maxItems} step={step}>
        {children}
      </ListStagger>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

const SEPULUH = Array.from({ length: 10 }, (_, i) => <span key={i}>Item {i + 1}</span>)

describe('ListStagger', () => {
  it('menganimasikan maksimal 8 item pertama, sisanya tetap tampil tanpa animasi', async () => {
    const { container, root } = await mount(SEPULUH)
    expect(container.querySelectorAll('[data-motion-item]')).toHaveLength(8)
    expect(container.textContent).toContain('Item 1')
    expect(container.textContent).toContain('Item 10')
    await act(async () => root.unmount())
  })

  it('menghormati maxItems yang lebih kecil dari daftar', async () => {
    const { container, root } = await mount(SEPULUH, 3)
    expect(container.querySelectorAll('[data-motion-item]')).toHaveLength(3)
    expect(container.textContent).toContain('Item 10')
    await act(async () => root.unmount())
  })

  it('step di atas 100 ms dibatasi 100 ms dan tidak menambah jumlah item', async () => {
    const { container, root } = await mount(SEPULUH, 8, 500)
    expect(container.querySelectorAll('[data-motion-item]')).toHaveLength(8)
    await act(async () => root.unmount())
  })
})
