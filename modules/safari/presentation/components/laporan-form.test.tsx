// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

vi.mock('@/modules/safari/presentation/actions/save-laporan-safari.action', () => ({
  saveLaporanSafariAction: vi.fn(),
}))

import { LaporanForm } from './laporan-form'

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
    root.render(<LaporanForm jenis="I" panitiaOptions={null} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('LaporanForm (D2 mobile)', () => {
  it('punya StickyActionBar dan tombol submit target 44px', async () => {
    const { container, root } = await mount()
    const bar = container.querySelector('[data-slot="sticky-action-bar"]')
    expect(bar).toBeTruthy()
    const submit = container.querySelector('button[type="submit"]') as HTMLButtonElement
    expect(submit).toBeTruthy()
    expect(submit.className).toContain('min-h-11')
    await act(async () => root.unmount())
  })

  it('kontrol utama pakai min-h-11 (input)', async () => {
    const { container, root } = await mount()
    const inputs = Array.from(container.querySelectorAll('input[name="periode"]')) as HTMLInputElement[]
    expect(inputs.length).toBe(1)
    // Input komponen ui/input membawa min-h-11
    expect(inputs[0].className).toContain('min-h-11')
    await act(async () => root.unmount())
  })
})
