// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

vi.mock('@/modules/safari/presentation/actions/delete-jurnal.action', () => ({
  deleteJurnalAction: vi.fn(),
}))

import { JurnalDeleteForm } from './jurnal-delete-form'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(layout?: 'inline' | 'stacked') {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<JurnalDeleteForm jurnalId="j1" {...(layout ? { layout } : {})} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

function tombol(teks: string) {
  return Array.from(document.querySelectorAll('button')).find((b) => b.textContent === teks) as HTMLButtonElement
}

describe('JurnalDeleteForm', () => {
  it('inline (daftar): tombol "Hapus" ringkas; input alasan tidak membengkakkan kartu sebelum dibuka', async () => {
    const { root } = await mount('inline')
    expect(document.querySelector('label')).toBeNull()
    expect(document.querySelector('input[name="alasan"]')).toBeNull()
    const pemicu = tombol('Hapus')
    expect(pemicu).toBeTruthy()
    expect(pemicu.className).toContain('min-h-11')
    await act(async () => {
      pemicu.click()
    })
    const alasan = document.querySelector('input[name="alasan"]') as HTMLInputElement
    expect(alasan).toBeTruthy()
    expect(alasan.required).toBe(true)
    expect(alasan.minLength).toBe(10)
    expect(alasan.className).toContain('min-h-11')
    expect(tombol('Hapus jurnal').className).toContain('min-h-11')
    await act(async () => root.unmount())
  })

  it('stacked (dialog): disclosure "Hapus…" tertutup default, terbuka menampilkan label + input', async () => {
    const { root } = await mount('stacked')
    expect(document.querySelector('input[name="alasan"]')).toBeNull()
    expect(document.body.textContent).not.toContain('Aksi berbahaya')
    const pemicu = tombol('Hapus…')
    expect(pemicu).toBeTruthy()
    expect(pemicu.className).toContain('min-h-11')
    expect(pemicu.getAttribute('aria-expanded')).toBe('false')
    await act(async () => {
      pemicu.click()
    })
    expect(pemicu.getAttribute('aria-expanded')).toBe('true')
    expect(document.body.textContent).toContain('Aksi berbahaya')
    const label = Array.from(document.querySelectorAll('label')).find((l) => l.textContent?.includes('Alasan hapus'))
    expect(label).toBeTruthy()
    const alasan = document.querySelector('input[name="alasan"]') as HTMLInputElement
    expect(alasan).toBeTruthy()
    expect(alasan.required).toBe(true)
    expect(alasan.minLength).toBe(10)
    expect(tombol('Hapus jurnal').className).toContain('min-h-11')
    await act(async () => root.unmount())
  })

  it('default layout adalah inline (dipakai daftar kartu/baris)', async () => {
    const { root } = await mount()
    expect(tombol('Hapus')).toBeTruthy()
    expect(tombol('Hapus…')).toBeUndefined()
    await act(async () => root.unmount())
  })
})