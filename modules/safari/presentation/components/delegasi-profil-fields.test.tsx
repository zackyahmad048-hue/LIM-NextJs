// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { KelasBagianFields, PondokFields } from './delegasi-profil-fields'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(ui: React.ReactNode) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<form>{ui}</form>)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

function pilih(nama: string, nilai: string) {
  const el = document.querySelector(`[name="${nama}"]`) as unknown as HTMLSelectElement
  const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value')!.set!
  act(() => {
    setter.call(el, nilai)
    el.dispatchEvent(new Event('change', { bubbles: true }))
  })
}

describe('PondokFields + KelasBagianFields', () => {
  it('INDUK mengaktifkan Himpunan dan menonaktifkan Unit; UNIT sebaliknya', async () => {
    const { container, root } = await mount(<PondokFields />)
    const himpunan = container.querySelector('input[name="himpunanPelajar"]') as HTMLInputElement
    const unit = container.querySelector('select[name="unitPondok"]') as HTMLSelectElement
    expect(himpunan.disabled).toBe(true)
    expect(unit.disabled).toBe(true)

    pilih('jenisPondok', 'INDUK')
    expect(himpunan.disabled).toBe(false)
    expect(unit.disabled).toBe(true)

    pilih('jenisPondok', 'UNIT')
    expect(himpunan.disabled).toBe(true)
    expect(himpunan.value).toBe('')
    expect(unit.disabled).toBe(false)
    await act(async () => root.unmount())
  })

  it('Bagian nonaktif sampai Kelas dipilih, dan kosong lagi bila Kelas dikosongkan', async () => {
    const { container, root } = await mount(<KelasBagianFields />)
    const bagian = container.querySelector('input[name="bagian"]') as HTMLInputElement
    expect(bagian.disabled).toBe(true)

    pilih('kelas', "Ma'had Aly Semester IV")
    expect(bagian.disabled).toBe(false)

    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')!.set!
    act(() => {
      setter.call(bagian, 'Sekretaris')
      bagian.dispatchEvent(new Event('input', { bubbles: true }))
    })
    pilih('kelas', '')
    expect(bagian.disabled).toBe(true)
    expect(bagian.value).toBe('')
    await act(async () => root.unmount())
  })
})
