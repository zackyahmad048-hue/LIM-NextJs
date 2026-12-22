// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { NativeSelect } from './native-select'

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
    root.render(
      <NativeSelect name="kelas" defaultValue="">
        <option value="">Pilih</option>
      </NativeSelect>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('NativeSelect', () => {
  it('punya target sentuh 44px, teks 16px, dan radius besar di mobile/tablet', async () => {
    const { container, root } = await mount()
    const select = container.querySelector('select')!
    expect(select.className).toContain('min-h-11')
    expect(select.className).toContain('text-base')
    expect(select.className).toContain('rounded-xl')
    expect(select.className).toContain('lg:min-h-9')
    // chevron dekoratif
    expect(container.querySelector('svg[aria-hidden="true"]')).toBeTruthy()
    await act(async () => root.unmount())
  })
})
