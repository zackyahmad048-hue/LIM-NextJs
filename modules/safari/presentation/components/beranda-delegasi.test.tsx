// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

const refresh = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }))
vi.mock('@/lib/auth', () => ({
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
}))
vi.mock('@/modules/safari/presentation/queries/get-beranda-safari.query', () => ({
  getBerandaDelegasiJurnalPage: vi.fn(),
  getBerandaDelegasiProfilPage: vi.fn(),
  getBerandaPanitiaRingkasanPage: vi.fn(),
  getBerandaPanitiaLaporanPage: vi.fn(),
}))

import { BerandaDelegasi } from './beranda-delegasi'
import { BerandaPanitia } from './beranda-panitia'
import {
  getBerandaDelegasiProfilPage,
  getBerandaDelegasiJurnalPage,
  getBerandaPanitiaRingkasanPage,
} from '@/modules/safari/presentation/queries/get-beranda-safari.query'

const AKTOR = { userId: 'u1', role: 'DELEGASI_SAFARI_DAERAH', isPanitiaManager: false }
const SESI = { user: { id: 'u1', role: 'DELEGASI_SAFARI_DAERAH' } } as never

beforeEach(() => {
  vi.mocked(getBerandaDelegasiJurnalPage).mockReset()
  vi.mocked(getBerandaDelegasiProfilPage).mockReset()
  vi.mocked(getBerandaPanitiaRingkasanPage).mockReset()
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

describe('BerandaDelegasi per blok', () => {
  it('blok jurnal gagal: blok profil tetap tampil', async () => {
    vi.mocked(getBerandaDelegasiJurnalPage).mockRejectedValue(new Error('uji gagal'))
    vi.mocked(getBerandaDelegasiProfilPage).mockResolvedValue({
      terhubung: true,
      nama: 'Ahmad Fauzi',
      panitiaLabel: 'SD-03 — Surabaya',
      kelas: "Ma'had Aly Semester II",
      bagian: null,
      statusLabel: 'Non-Wajib',
    })
    const { container, root } = await mount(<BerandaDelegasi actor={AKTOR} session={SESI} gregorian="Jumat" />)
    expect(container.textContent).toContain('Bagian ini belum bisa dimuat.')
    expect(container.textContent).toContain('Ahmad Fauzi')
    expect(container.textContent).toContain('Profil singkat')
    await act(async () => root.unmount())
  })

  it('belum terhubung: pesan khusus tanpa tombol aksi', async () => {
    vi.mocked(getBerandaDelegasiJurnalPage).mockResolvedValue({ terhubung: false })
    vi.mocked(getBerandaDelegasiProfilPage).mockResolvedValue({ terhubung: false })
    const { container, root } = await mount(<BerandaDelegasi actor={AKTOR} session={SESI} gregorian="Jumat" />)
    expect(container.textContent).toContain('Akun Anda belum terhubung ke panitia/data delegasi. Hubungi pengurus.')
    expect(container.querySelector('a')).toBeNull()
    await act(async () => root.unmount())
  })
})

describe('BerandaPanitia belum terhubung', () => {
  it('ringkasan belum terhubung: pesan khusus tanpa tombol aksi', async () => {
    vi.mocked(getBerandaPanitiaRingkasanPage).mockResolvedValue({ terhubung: false })
    const { container, root } = await mount(
      <BerandaPanitia actor={{ userId: 'u2', role: 'PANITIA_SAFARI_DAERAH', isPanitiaManager: false }} session={SESI} gregorian="Jumat" />,
    )
    expect(container.textContent).toContain('Akun Anda belum terhubung ke panitia/data delegasi. Hubungi pengurus.')
    expect(container.querySelector('a')).toBeNull()
    await act(async () => root.unmount())
  })
})
