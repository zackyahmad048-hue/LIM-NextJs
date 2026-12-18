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

async function mount(props: Record<string, unknown> = {}) {
  const { FormSection } = await import('./form-section')
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <FormSection title="Identitas delegasi" help="Nama dan kontak untuk login." {...props}>
        <input name="namaLengkap" />
      </FormSection>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('FormSection', () => {
  it('menampilkan judul dan bantuan', async () => {
    const { container, root } = await mount()
    expect(container.querySelector('h3')?.textContent).toBe('Identitas delegasi')
    expect(container.textContent).toContain('Nama dan kontak untuk login.')
    await act(async () => root.unmount())
  })

  it('tanpa bantuan tetap merender judul saja', async () => {
    const { container, root } = await mount({ help: undefined })
    expect(container.querySelector('h3')?.textContent).toBe('Identitas delegasi')
    expect(container.textContent).not.toContain('Nama dan kontak')
    await act(async () => root.unmount())
  })

  it('membungkus isian di dalam section', async () => {
    const { container, root } = await mount()
    expect(container.querySelector('section')).toBeTruthy()
    expect(container.querySelector('input[name="namaLengkap"]')).toBeTruthy()
    await act(async () => root.unmount())
  })
})
