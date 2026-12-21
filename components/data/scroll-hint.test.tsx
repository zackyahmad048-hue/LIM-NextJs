// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { ScrollHint } from './scroll-hint'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  // jsdom tidak punya ResizeObserver
  ;(globalThis as unknown as { ResizeObserver?: unknown }).ResizeObserver = class {
    observe() {}
    disconnect() {}
  }
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(scrollWidth: number, clientWidth: number, scrollLeft = 0) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <ScrollHint scrollClassName="rounded border">
        <table>
          <tbody>
            <tr><td>isi</td></tr>
          </tbody>
        </table>
      </ScrollHint>,
    )
  })
  const viewport = container.querySelector('[data-slot="scroll-hint-viewport"]') as HTMLDivElement
  Object.defineProperty(viewport, 'scrollWidth', { configurable: true, value: scrollWidth })
  Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: clientWidth })
  Object.defineProperty(viewport, 'scrollLeft', { configurable: true, value: scrollLeft, writable: true })
  // picu cek ulang
  await act(async () => {
    viewport.dispatchEvent(new Event('scroll'))
  })
  return { container, root, viewport }
}

describe('ScrollHint', () => {
  it('menampilkan bayangan dan petunjuk saat konten meluber ke kanan', async () => {
    const { container, root } = await mount(800, 300, 0)
    const shadow = container.querySelector('[data-slot="scroll-hint-shadow"]') as HTMLElement
    const label = container.querySelector('[data-slot="scroll-hint-label"]') as HTMLElement
    expect(shadow.getAttribute('data-visible')).toBe('true')
    expect(label.getAttribute('data-visible')).toBe('true')
    expect(label.className).toContain('md:hidden')
    await act(async () => root.unmount())
  })

  it('menyembunyikan bayangan/petunjuk saat sudah mentok kanan', async () => {
    const { container, root, viewport } = await mount(800, 300, 0)
    // gulir sampai mentok
    Object.defineProperty(viewport, 'scrollLeft', { configurable: true, value: 500, writable: true })
    await act(async () => {
      viewport.dispatchEvent(new Event('scroll'))
    })
    const shadow = container.querySelector('[data-slot="scroll-hint-shadow"]') as HTMLElement
    const label = container.querySelector('[data-slot="scroll-hint-label"]') as HTMLElement
    expect(shadow.getAttribute('data-visible')).toBe('false')
    expect(label.getAttribute('data-visible')).toBe('false')
    await act(async () => root.unmount())
  })

  it('tidak menampilkan indikator bila konten tidak meluber', async () => {
    const { container, root } = await mount(300, 300, 0)
    const shadow = container.querySelector('[data-slot="scroll-hint-shadow"]') as HTMLElement
    expect(shadow.getAttribute('data-visible')).toBe('false')
    await act(async () => root.unmount())
  })
})
