// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

const push = vi.fn()
const replace = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push, replace }) }))
vi.mock('@/modules/safari/presentation/actions/delete-jurnal.action', () => ({
  deleteJurnalAction: vi.fn(),
}))

import { JurnalDetailDialog } from './jurnal-detail-dialog'
import type { JurnalSafariRecord } from '@/modules/safari/domain/jurnal-safari.repository'

const ROW = {
  id: 'j1',
  delegasiId: 'd1',
  delegasiNama: 'Ahmad Fauzi',
  tanggal: new Date('2026-02-20T00:00:00.000Z'),
  createdAt: new Date('2026-02-20T14:10:00.000Z'),
  updatedAt: new Date('2026-02-21T01:02:00.000Z'),
  kultumDilaksanakan: true,
  kultumIsi: 'Ceramah tiga menit',
  kendalaCatatan: '-',
  catatanUmum: 'Catatan harian',
} as unknown as JurnalSafariRecord & { delegasiNama: string }

const DASAR = {
  row: ROW,
  canEdit: false,
  canDelete: false,
  closeHref: '/dashboard/safari/jurnal?tab=senarai',
}

beforeEach(() => {
  push.mockReset()
  replace.mockReset()
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(extra: Record<string, unknown> = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<JurnalDetailDialog {...DASAR} {...extra} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('JurnalDetailDialog', () => {
  it('menampilkan nama delegasi dan isi tiap seksi jurnal', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Ahmad Fauzi')
    // Judul seksi mengikuti JURNAL_SECTIONS (D12, PR-5).
    expect(document.body.textContent).toContain('Kegiatan utama')
    expect(document.body.textContent).toContain('Kegiatan lain')
    expect(document.body.textContent).toContain('Kendala dan catatan')
    expect(document.body.textContent).toContain('Ceramah tiga menit')
    await act(async () => root.unmount())
  })

  it('tanpa hak: tidak ada tombol Perbaiki maupun form hapus', async () => {
    const { root } = await mount()
    expect(document.body.textContent).not.toContain('Perbaiki')
    expect(document.querySelector('input[name="alasan"]')).toBeNull()
    await act(async () => root.unmount())
  })

  it('pengelola melihat Perbaiki; hapus terlipat di balik disclosure "Hapus…" yang tertutup default', async () => {
    const { root } = await mount({ canEdit: true, editHref: '/dashboard/safari/jurnal?edit=j1', canDelete: true })
    expect(document.body.textContent).toContain('Perbaiki')
    // Tertutup default: input alasan dan label "Aksi berbahaya" belum ada di DOM.
    expect(document.querySelector('input[name="alasan"]')).toBeNull()
    expect(document.body.textContent).not.toContain('Aksi berbahaya')
    const pemicu = Array.from(document.querySelectorAll('button')).find((b) => b.textContent === 'Hapus…')
    expect(pemicu).toBeTruthy()
    expect(pemicu?.getAttribute('aria-expanded')).toBe('false')
    await act(async () => {
      pemicu!.click()
    })
    // Dibuka: label + input alasan + tombol hapus muncul.
    expect(pemicu?.getAttribute('aria-expanded')).toBe('true')
    expect(document.body.textContent).toContain('Aksi berbahaya')
    const alasan = document.querySelector('input[name="alasan"]') as HTMLInputElement
    expect(alasan).toBeTruthy()
    expect(alasan.required).toBe(true)
    expect(alasan.minLength).toBe(10)
    const hapus = Array.from(document.querySelectorAll('button')).find((b) => b.textContent === 'Hapus jurnal')
    expect(hapus).toBeTruthy()
    await act(async () => root.unmount())
  })

  it('menutup dialog memakai replace, bukan push', async () => {
    const { root } = await mount()
    const tombolTutup = document.querySelector('[data-slot="dialog-close"]') as HTMLButtonElement
    expect(tombolTutup).toBeTruthy()
    await act(async () => {
      tombolTutup.click()
    })
    expect(replace).toHaveBeenCalledWith('/dashboard/safari/jurnal?tab=senarai')
    expect(push).not.toHaveBeenCalled()
    await act(async () => root.unmount())
  })

  it('navigasi sebelumnya/berikutnya memakai replace dengan href yang diberikan', async () => {
    const { root } = await mount({
      prevHref: '/dashboard/safari/jurnal?jurnal=j0',
      nextHref: '/dashboard/safari/jurnal?jurnal=j2',
      posisi: 2,
      total: 5,
    })
    expect(document.body.textContent).toContain('2 dari 5')
    const tombol = Array.from(document.querySelectorAll('button')).filter((b) =>
      /Sebelumnya|Berikutnya/.test(b.textContent ?? ''),
    ) as HTMLButtonElement[]
    expect(tombol).toHaveLength(2)
    await act(async () => {
      tombol[0]!.click()
      tombol[1]!.click()
    })
    expect(replace).toHaveBeenCalledWith('/dashboard/safari/jurnal?jurnal=j0')
    expect(replace).toHaveBeenCalledWith('/dashboard/safari/jurnal?jurnal=j2')
    expect(push).not.toHaveBeenCalled()
    expect(document.body.textContent).toContain('Navigasi mengikuti halaman daftar saat ini.')
    await act(async () => root.unmount())
  })

  it('tanpa posisi/total: tidak ada penghitung navigasi', async () => {
    const { root } = await mount()
    expect(document.body.textContent).not.toMatch(/\d+ dari \d+/)
    await act(async () => root.unmount())
  })
})
