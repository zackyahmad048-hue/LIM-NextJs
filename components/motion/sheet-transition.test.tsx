// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

// jsdom tidak menjalankan animasi; kunci reduced motion seperti pola tes sidebar.
vi.mock('framer-motion', async (importOriginal) => ({
  ...(await importOriginal<typeof import('framer-motion')>()),
  useReducedMotion: () => true,
}))

import { SheetTransition } from './sheet-transition'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(open: boolean, side?: 'bottom' | 'right') {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <SheetTransition open={open} side={side}>
        <div>Isi sheet</div>
      </SheetTransition>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('SheetTransition', () => {
  it('tidak merender isi saat tertutup', async () => {
    const { container, root } = await mount(false)
    expect(container.querySelector('[data-motion]')).toBeNull()
    expect(container.textContent).toBe('')
    await act(async () => root.unmount())
  })

  it('merender isi dengan penanda motion saat terbuka', async () => {
    const { container, root } = await mount(true, 'bottom')
    const layer = container.querySelector('[data-motion]')
    expect(layer).not.toBeNull()
    expect(layer!.textContent).toContain('Isi sheet')
    await act(async () => root.unmount())
  })

  it('menerima sisi kanan untuk drawer tanpa mengubah struktur', async () => {
    const { container, root } = await mount(true, 'right')
    expect(container.querySelector('[data-motion]')!.textContent).toContain('Isi sheet')
    await act(async () => root.unmount())
  })
})
