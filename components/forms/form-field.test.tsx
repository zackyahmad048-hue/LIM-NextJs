// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { FormField } from './form-field'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(errors?: Record<string, string[]>) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <FormField label="Nama" name="nama" required errors={errors}>
        <input id="nama" name="nama" />
      </FormField>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('FormField', () => {
  it('label medium + penanda wajib', async () => {
    const { container, root } = await mount()
    const label = container.querySelector('label')!
    expect(label.className).toContain('text-sm')
    expect(label.className).toContain('font-medium')
    expect(label.textContent).toContain('*')
    await act(async () => root.unmount())
  })

  it('error tampil teks 14px dengan ikon dan role alert', async () => {
    const { container, root } = await mount({ nama: ['Wajib diisi'] })
    const alert = container.querySelector('[role="alert"]')!
    expect(alert.textContent).toContain('Wajib diisi')
    expect(alert.className).toContain('text-sm')
    expect(alert.querySelector('svg[aria-hidden="true"]')).toBeTruthy()
    await act(async () => root.unmount())
  })
})
