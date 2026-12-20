// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { StickyActionBar } from './sticky-action-bar'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(className?: string) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <StickyActionBar className={className}>
        <button type="submit">Kirim jurnal</button>
      </StickyActionBar>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('StickyActionBar', () => {
  it('menempel bawah di mobile dengan ruang safe-area dan border atas', async () => {
    const { container, root } = await mount()
    const bar = container.querySelector('[data-slot="sticky-action-bar"]')!
    expect(bar.className).toContain('sticky')
    expect(bar.className).toContain('bottom-0')
    expect(bar.className).toContain('border-t')
    expect(bar.className).toContain('bg-background')
    expect(bar.className).toContain('env(safe-area-inset-bottom)')
    expect(bar.textContent).toContain('Kirim jurnal')
    await act(async () => root.unmount())
  })

  it('kembali mengalir di md ke atas dan menggabungkan className pemakai', async () => {
    const { container, root } = await mount('extra-kelas')
    const bar = container.querySelector('[data-slot="sticky-action-bar"]')!
    expect(bar.className).toContain('md:static')
    expect(bar.className).toContain('extra-kelas')
    await act(async () => root.unmount())
  })
})
