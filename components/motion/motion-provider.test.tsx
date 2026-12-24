// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MotionProvider } from './motion-provider'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  document.documentElement.setAttribute('data-motion-pending', '')
})

afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
  document.documentElement.removeAttribute('data-motion-pending')
  delete (window as Window & { __LIM_HYDRATED__?: boolean }).__LIM_HYDRATED__
})

describe('MotionProvider (pengaman audit P1 154 baris)', () => {
  it('membatalkan fallback CSS saat Motion mengambil alih dan menandai hydrate', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(<MotionProvider>konten</MotionProvider>)
    })

    expect(document.documentElement.hasAttribute('data-motion-pending')).toBe(false)
    expect((window as Window & { __LIM_HYDRATED__?: boolean }).__LIM_HYDRATED__).toBe(true)
    await act(async () => root.unmount())
  })

  it('menampilkan elemen [data-motion] di viewport yang macet setelah 2,5 dtk', async () => {
    const stuck = document.createElement('div')
    stuck.setAttribute('data-motion', '')
    stuck.style.opacity = '0'
    stuck.style.transform = 'translateY(24px)'
    vi.spyOn(stuck, 'getBoundingClientRect').mockReturnValue({
      top: 0, bottom: 100, left: 0, right: 100, width: 100, height: 100, x: 0, y: 0, toJSON: () => ({}),
    })
    const offscreen = stuck.cloneNode(true) as HTMLElement
    vi.spyOn(offscreen, 'getBoundingClientRect').mockReturnValue({
      top: 2000, bottom: 2100, left: 0, right: 100, width: 100, height: 100, x: 0, y: 0, toJSON: () => ({}),
    })
    document.body.append(stuck, offscreen)
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(<MotionProvider>konten</MotionProvider>)
    })

    await act(async () => {
      vi.advanceTimersByTime(2500)
    })

    expect(stuck.style.opacity).toBe('1')
    expect(stuck.style.transform).toBe('none')
    expect(offscreen.style.opacity).toBe('0')
    await act(async () => root.unmount())
  })

  it('menampilkan motion SSR tanpa data-motion yang macet di viewport', async () => {
    const ssr = document.createElement('div')
    ssr.style.opacity = '0'
    ssr.style.transform = 'translateY(24px)'
    vi.spyOn(ssr, 'getBoundingClientRect').mockReturnValue({
      top: 0, bottom: 100, left: 0, right: 100, width: 100, height: 100, x: 0, y: 0, toJSON: () => ({}),
    })
    document.body.append(ssr)
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(<MotionProvider>konten</MotionProvider>)
    })
    await act(async () => {
      vi.advanceTimersByTime(2500)
    })
    expect(ssr.style.opacity).toBe('1')
    expect(ssr.style.transform).toBe('none')
    await act(async () => root.unmount())
  })
})
