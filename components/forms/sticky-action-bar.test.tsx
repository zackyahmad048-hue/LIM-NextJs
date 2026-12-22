// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { StickyActionBar } from './sticky-action-bar'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  document.body.innerHTML = ''
  document.documentElement.style.removeProperty('scroll-padding-bottom')
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

async function mount(className?: string, input = false) {
  const container = document.createElement('form')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <>
        {input && <input id="terakhir" name="terakhir" />}
        <StickyActionBar className={className}>
          <button type="submit">Kirim jurnal</button>
        </StickyActionBar>
      </>,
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

  it('menandai form dan menyinkronkan tinggi bar untuk ruang bawah', async () => {
    const { container, root } = await mount()
    expect(container.dataset.stickyActionForm).toBe('true')
    expect(container.style.getPropertyValue('--lim-sticky-bar-h')).toMatch(/px$/)
    await act(async () => root.unmount())
    expect(container.dataset.stickyActionForm).toBeUndefined()
  })

  it('mengatur scroll-padding-bottom saat keyboard virtual terbuka dan menggulir input fokus ke tengah', async () => {
    let viewportHeight = 844
    const listeners = new Set<() => void>()
    vi.stubGlobal('visualViewport', {
      get height() {
        return viewportHeight
      },
      addEventListener: (_: string, fn: () => void) => listeners.add(fn),
      removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
    })
    const { container, root } = await mount(undefined, true)
    const input = container.querySelector<HTMLInputElement>('#terakhir')!
    const scroll = vi.fn()
    input.scrollIntoView = scroll
    vi.useFakeTimers()

    viewportHeight = 420
    await act(async () => {
      listeners.forEach((fn) => fn())
    })
    expect(document.documentElement.style.scrollPaddingBottom).toMatch(/px$/)

    await act(async () => {
      input.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
      vi.advanceTimersByTime(50)
    })
    expect(scroll).toHaveBeenCalledWith({ block: 'center' })
    await act(async () => root.unmount())
    expect(document.documentElement.style.scrollPaddingBottom).toBe('')
  })
})
