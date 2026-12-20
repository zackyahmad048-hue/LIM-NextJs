// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(props: Record<string, unknown> = {}) {
  const { YaTidakField } = await import('./ya-tidak-field')
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<YaTidakField name="kultumDilaksanakan" label="Melaksanakan kultum?" {...props} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  const input = Array.from(container.querySelectorAll('input')) as HTMLInputElement[]
  return { container, root, input }
}

describe('YaTidakField', () => {
  it('merender sepasang pilihan Ya dan Tidak dengan nama field yang sama', async () => {
    const { container, root, input } = await mount()
    expect(input).toHaveLength(2)
    expect(input.map((i) => i.value)).toEqual(['true', 'false'])
    expect(input.every((i) => i.name === 'kultumDilaksanakan')).toBe(true)
    expect(container.textContent).toContain('Ya')
    expect(container.textContent).toContain('Tidak')
    await act(async () => root.unmount())
  })

  it('buat baru: tidak ada nilai bawaan tersembunyi', async () => {
    const { root, input } = await mount()
    expect(input.some((i) => i.checked)).toBe(false)
    await act(async () => root.unmount())
  })

  it('ubah: nilai tersimpan yang terpilih', async () => {
    const { root, input } = await mount({ value: true })
    expect(input.find((i) => i.value === 'true')!.checked).toBe(true)
    expect(input.find((i) => i.value === 'false')!.checked).toBe(false)
    await act(async () => root.unmount())
  })

  it('wajib: input membawa atribut required', async () => {
    const { root, input } = await mount()
    expect(input.every((i) => i.required)).toBe(true)
    await act(async () => root.unmount())
  })

  it('pertanyaan dan bantuan terhubung ke grup pilihan', async () => {
    const { container, root } = await mount({ help: 'Isi kalau memang dilaksanakan' })
    const group = container.querySelector('[role="group"]')
    expect(group?.getAttribute('aria-labelledby')).toBe('kultumDilaksanakan-label')
    expect(container.textContent).toContain('Isi kalau memang dilaksanakan')
    await act(async () => root.unmount())
  })

  it('terkendalikan: klik memanggil onValueChange dengan pilihan pengguna', async () => {
    const onValueChange = vi.fn()
    const { root, input } = await mount({ onValueChange })
    const ya = input.find((i) => i.value === 'true')!
    await act(async () => {
      ya.click()
    })
    expect(onValueChange).toHaveBeenCalledWith(true)
    await act(async () => root.unmount())
  })

  it('nilai dari props yang terlihat terpilih, tanpa nilai bawaan tersembunyi', async () => {
    const kosong = await mount({ value: undefined })
    expect(kosong.input.some((i) => i.checked)).toBe(false)
    await act(async () => kosong.root.unmount())
    document.body.innerHTML = ''

    const tidak = await mount({ value: false })
    expect(tidak.input.find((i) => i.value === 'false')!.checked).toBe(true)
    expect(tidak.input.find((i) => i.value === 'true')!.checked).toBe(false)
    await act(async () => tidak.root.unmount())
  })

  it('wajib: bintang penanda wajib ikut tampil', async () => {
    const { container, root } = await mount()
    expect(container.textContent).toContain('*')
    await act(async () => root.unmount())
  })

  it('segmented control: target sentuh 44px dan lebar penuh', async () => {
    const { container, root } = await mount()
    const group = container.querySelector('[data-slot="segmented-control"]')!
    expect(group.className).toContain('w-full')
    expect(group.className).toContain('rounded-xl')
    const targets = Array.from(container.querySelectorAll('label span')).filter((el) =>
      (el as HTMLElement).className.includes('min-h-11'),
    )
    expect(targets.length).toBe(2)
    await act(async () => root.unmount())
  })
})
