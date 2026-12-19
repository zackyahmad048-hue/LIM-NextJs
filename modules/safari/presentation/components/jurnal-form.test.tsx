// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

vi.mock('@/modules/safari/presentation/actions/create-jurnal.action', () => ({
  createJurnalAction: vi.fn(),
}))
vi.mock('@/modules/safari/presentation/actions/fix-jurnal.action', () => ({
  fixJurnalAction: vi.fn(),
}))

import { JurnalForm } from './jurnal-form'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'

const TERBAIK = {
  id: 'j1',
  kultumDilaksanakan: true,
  kultumIsi: 'Kultum subuh',
  kendalaCatatan: '-',
  catatanUmum: 'Catatan harian',
} as unknown as JurnalHarianSafariRecord

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(props: Record<string, unknown> = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<JurnalForm mode="create" isDelegasi {...props} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

function klik(nama: string, nilai: string) {
  const input = Array.from(document.querySelectorAll(`input[name="${nama}"]`)).find(
    (i) => (i as HTMLInputElement).value === nilai,
  ) as HTMLInputElement
  act(() => {
    input.click()
  })
}

describe('JurnalForm', () => {
  it('tidak ada checkbox polos: setiap pertanyaan ya/tidak jadi sepasang Ya/Tidak', async () => {
    const { root } = await mount()
    expect(document.querySelectorAll('input[type="checkbox"]')).toHaveLength(0)
    const pilihan = document.querySelectorAll('input[name="kultumDilaksanakan"]')
    expect(pilihan).toHaveLength(2)
    expect(Array.from(pilihan).map((i) => (i as HTMLInputElement).value)).toEqual(['true', 'false'])
    await act(async () => root.unmount())
  })

  it('buat baru: belum ada pertanyaan yang terjawab', async () => {
    const { root } = await mount()
    const radio = Array.from(document.querySelectorAll('input[type="radio"]')) as HTMLInputElement[]
    expect(radio.length).toBeGreaterThan(0)
    expect(radio.some((i) => i.checked)).toBe(false)
    await act(async () => root.unmount())
  })

  it('memilih Ya memunculkan rinciannya tepat di bawah pertanyaan', async () => {
    const { root } = await mount()
    expect(document.querySelector('textarea[name="kultumIsi"]')).toBeNull()
    klik('kultumDilaksanakan', 'true')
    expect(document.querySelector('textarea[name="kultumIsi"]')).toBeTruthy()
    klik('kultumDilaksanakan', 'false')
    expect(document.querySelector('textarea[name="kultumIsi"]')).toBeNull()
    await act(async () => root.unmount())
  })

  it('penanda wajib seragam: legends di atas form, tanpa sufiks "(wajib)"', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Yang bertanda * wajib diisi.')
    expect(document.body.textContent).not.toContain('(wajib)')
    await act(async () => root.unmount())
  })

  it('tiap seksi dibungkus FormSection dan dipisahkan Separator', async () => {
    const { root } = await mount()
    expect(document.querySelectorAll('[data-slot="form-section"]')).toHaveLength(3)
    expect(document.querySelectorAll('[data-slot="separator"]')).toHaveLength(2)
    await act(async () => root.unmount())
  })

  it('judul seksi A/B/C sesuai D12 dan seksi B punya 8 sub-seksi akordeon', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Kegiatan utama')
    expect(document.body.textContent).toContain('Kegiatan lain')
    expect(document.body.textContent).toContain('Kendala dan catatan')
    expect(document.querySelectorAll('[data-slot="accordion-item"]')).toHaveLength(8)
    await act(async () => root.unmount())
  })

  it('progres berubah saat pertanyaan dijawab, tanpa reload', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Progres 0 dari 15 terisi')
    klik('kultumDilaksanakan', 'false')
    expect(document.body.textContent).toContain('Progres 1 dari 15 terisi')
    await act(async () => root.unmount())
  })

  it('ubah: nilai tersimpan yang terpilih dan rinciannya langsung terbuka', async () => {
    const { root } = await mount({ mode: 'edit', initial: TERBAIK })
    const ya = Array.from(document.querySelectorAll('input[name="kultumDilaksanakan"]')).find(
      (i) => (i as HTMLInputElement).value === 'true',
    ) as HTMLInputElement
    expect(ya.checked).toBe(true)
    expect(document.querySelector('textarea[name="kultumIsi"]')).toBeTruthy()
    await act(async () => root.unmount())
  })
})