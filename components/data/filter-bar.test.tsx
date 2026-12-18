// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount() {
  const { FilterBar } = await import('./filter-bar')
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <FilterBar>
        <input name="q" />
        <select name="status">
          <option value="semua">Semua status</option>
        </select>
      </FilterBar>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  const tombol = container.querySelector('button') as HTMLButtonElement
  const panel = container.querySelector('#filter-bar-panel')
  return { container, root, tombol, panel }
}

describe('FilterBar', () => {
  it('kontrol dirender sekali saja, jadi tidak ada nama input ganda', async () => {
    const { container, root } = await mount()
    expect(container.querySelectorAll('input[name="q"]')).toHaveLength(1)
    expect(container.querySelectorAll('select[name="status"]')).toHaveLength(1)
    await act(async () => root.unmount())
  })

  it('panel tertutup saat awal dan tombol menyatakan keadaan lewat aria-expanded', async () => {
    const { root, tombol, panel } = await mount()
    expect(tombol.getAttribute('aria-expanded')).toBe('false')
    expect(tombol.textContent).toBe('Filter')
    expect(panel!.className).toContain('hidden')
    await act(async () => root.unmount())
  })

  it('tombol membuka panel dan mengubah label', async () => {
    const { root, tombol, panel } = await mount()
    await act(async () => {
      tombol.click()
    })
    expect(tombol.getAttribute('aria-expanded')).toBe('true')
    expect(tombol.textContent).toBe('Tutup filter')
    expect(panel!.className).not.toContain('hidden')
    await act(async () => {
      tombol.click()
    })
    expect(tombol.getAttribute('aria-expanded')).toBe('false')
    await act(async () => root.unmount())
  })

  it('tombol menunjuk ke panel lewat aria-controls', async () => {
    const { root, tombol } = await mount()
    expect(tombol.getAttribute('aria-controls')).toBe('filter-bar-panel')
    await act(async () => root.unmount())
  })
})
