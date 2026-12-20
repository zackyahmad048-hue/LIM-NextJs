// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
vi.mock('@/lib/auth', () => ({
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
}))
vi.mock('@/modules/safari/presentation/queries/get-beranda-safari.query', () => ({
  getBerandaWilayahPage: vi.fn(),
  getBerandaAdminSafariPage: vi.fn(),
  getBerandaDelegasiJurnalPage: vi.fn(),
  getBerandaDelegasiProfilPage: vi.fn(),
  getBerandaPanitiaRingkasanPage: vi.fn(),
  getBerandaPanitiaLaporanPage: vi.fn(),
}))

import { BerandaWilayah } from './beranda-wilayah'
import { getBerandaWilayahPage } from '@/modules/safari/presentation/queries/get-beranda-safari.query'

const AKTOR = { userId: 'u-pw', role: 'PW', isPanitiaManager: false }
const SESI = { user: { id: 'u-pw', role: 'PW' } } as never

beforeEach(() => {
  vi.mocked(getBerandaWilayahPage).mockReset()
  vi.spyOn(console, 'error').mockImplementation(() => {})
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

async function mount(ui: React.ReactNode) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(ui)
    await new Promise((resolve) => setTimeout(resolve, 0))
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('BerandaWilayah', () => {
  it('cakupan kosong -> pesan ramah, bukan tabel kosong', async () => {
    vi.mocked(getBerandaWilayahPage).mockResolvedValue({
      jumlahPanitia: 0,
      delegasiAktif: 0,
      jurnalHariIni: 0,
      persenJurnalHariIni: 0,
      panitiaLaporanLengkap: 0,
      perluDibantu: [],
    })
    const { container, root } = await mount(<BerandaWilayah actor={AKTOR} session={SESI} gregorian="Jumat" />)
    expect(container.textContent).toContain('Belum ada panitia di wilayah Anda.')
    await act(async () => root.unmount())
  })

  it('semua beres -> kalimat ramah di blok tertinggal', async () => {
    vi.mocked(getBerandaWilayahPage).mockResolvedValue({
      jumlahPanitia: 2,
      delegasiAktif: 4,
      jurnalHariIni: 4,
      persenJurnalHariIni: 100,
      panitiaLaporanLengkap: 2,
      perluDibantu: [],
    })
    const { container, root } = await mount(<BerandaWilayah actor={AKTOR} session={SESI} gregorian="Jumat" />)
    expect(container.textContent).toContain('Semua panitia di wilayah Anda sudah beres hari ini.')
    expect(container.textContent).toContain('100%')
    const labels = Array.from(container.querySelectorAll('dt'))
    expect(labels.length).toBe(4)
    for (const label of labels) expect(label.className).toContain('min-h-10')
    await act(async () => root.unmount())
  })
})
