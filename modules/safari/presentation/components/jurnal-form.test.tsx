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
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'

const TERBAIK = {
  id: 'j1',
  kultumDilaksanakan: true,
  kultumIsi: 'Kultum subuh',
  kendalaCatatan: '-',
  catatanUmum: 'Catatan harian',
} as unknown as JurnalHarianSafariRecord

beforeEach(() => {
  vi.mocked(createJurnalAction).mockReset()
  // Kasus tertutup hanya terjadi di mobile (<1024px); jsdom melaporkan lebar desktop.
  window.matchMedia = vi.fn().mockReturnValue({ matches: false, media: '', addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn(), onchange: null, dispatchEvent: vi.fn() }) as typeof window.matchMedia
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

function pemicu(label: string) {
  return Array.from(document.querySelectorAll('button')).find((b) => b.textContent?.includes(label)) as HTMLButtonElement
}

function formData() {
  return new FormData(document.querySelector('form') as HTMLFormElement)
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

  it('isi sub-seksi B lalu tutup: nilai tetap di DOM dan ikut FormData (keepMounted)', async () => {
    const { root } = await mount()
    await act(async () => {
      pemicu('Imam 5 waktu').click()
    })
    klik('imamSubuh', 'true')
    klik('imamIsya', 'false')
    await act(async () => {
      pemicu('Imam 5 waktu').click()
    })
    expect(pemicu('Imam 5 waktu').getAttribute('aria-expanded')).toBe('false')
    const ya = Array.from(document.querySelectorAll('input[name="imamSubuh"]')).find(
      (i) => (i as HTMLInputElement).value === 'true',
    ) as HTMLInputElement
    expect(ya).toBeTruthy()
    expect(ya.checked).toBe(true)
    expect(formData().get('imamSubuh')).toBe('true')
    expect(formData().get('imamIsya')).toBe('false')
    await act(async () => root.unmount())
  })

  it('teks di panel tertutup tetap ikut FormData, bukan hanya Ya/Tidak', async () => {
    const { root } = await mount()
    await act(async () => {
      pemicu('Kegiatan positif lain').click()
    })
    const textarea = document.querySelector('textarea[name="kegiatanPositifLain"]') as HTMLTextAreaElement
    expect(textarea).toBeTruthy()
    act(() => {
      textarea.value = 'Kegiatan sosial ke panti wreda'
    })
    await act(async () => {
      pemicu('Kegiatan positif lain').click()
    })
    expect(pemicu('Kegiatan positif lain').getAttribute('aria-expanded')).toBe('false')
    expect(formData().get('kegiatanPositifLain')).toBe('Kegiatan sosial ke panti wreda')
    await act(async () => root.unmount())
  })

  it('StickyActionBar ada dan tombol kirimnya min-h-11', async () => {
    const { root } = await mount()
    const bar = document.querySelector('[data-slot="sticky-action-bar"]')
    expect(bar).toBeTruthy()
    const submit = bar?.querySelector('button[type="submit"]')
    expect(submit).toBeTruthy()
    expect(submit?.className).toContain('min-h-11')
    await act(async () => root.unmount())
  })

  it('ubah: grup B lengkap yang tertutup tetap mengirim nilai awal', async () => {
    const lengkap = {
      ...TERBAIK,
      imamTarawihDilaksanakan: false,
      kegiatanPositifLain: '',
    } as unknown as JurnalHarianSafariRecord
    const { root } = await mount({ mode: 'edit', initial: lengkap })
    expect(pemicu('Imam Tarawih').getAttribute('aria-expanded')).toBe('false')
    expect(formData().get('imamTarawihDilaksanakan')).toBe('false')
    await act(async () => root.unmount())
  })

  it('error server di sub-seksi tertutup: item terbuka dan fokus ke field salah', async () => {
    vi.mocked(createJurnalAction).mockResolvedValue({
      success: false,
      error: 'Periksa isian',
      errors: { imamSubuh: ['Pilih Ya atau Tidak'] },
    } as never)
    const { root } = await mount()
    expect(pemicu('Imam 5 waktu').getAttribute('aria-expanded')).not.toBe('true')
    // Event submit langsung: klik tombol submit di jsdom ditahan validasi native
    // pada radio required di panel tertutup, padahal di browser panel hidden
    // dikecualikan dari constraint validation.
    const formEl = document.querySelector('form') as HTMLFormElement
    await act(async () => {
      formEl.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(pemicu('Imam 5 waktu').getAttribute('aria-expanded')).toBe('true')
    expect(document.body.textContent).toContain('Pilih Ya atau Tidak')
    expect((document.activeElement as HTMLElement | null)?.getAttribute('name')).toBe('imamSubuh')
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