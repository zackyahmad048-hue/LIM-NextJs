// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

const push = vi.fn()
const replace = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push, replace }) }))
vi.mock('@/modules/safari/presentation/actions/send-laporan-safari.action', () => ({
  sendLaporanSafariAction: vi.fn(),
}))
vi.mock('@/modules/safari/presentation/actions/delete-laporan-safari-draft.action', () => ({
  deleteLaporanSafariDraftAction: vi.fn(),
}))
vi.mock('@/modules/safari/presentation/actions/delete-laporan-safari-sent.action', () => ({
  deleteLaporanSafariSentAction: vi.fn(),
}))

import { LaporanDetailDialog } from './laporan-detail-dialog'
import type { LaporanSafariRow } from '@/modules/safari/domain/laporan-safari.types'

function baris(status: 'DRAFT' | 'DIKIRIM', tambahan: Record<string, unknown> = {}): LaporanSafariRow {
  return {
    id: 'l1',
    panitiaSafariDaerahId: 'pan1',
    periode: '1448H',
    status,
    createdById: 'u1',
    unitId: null,
    deletedAt: null,
    createdAt: new Date('2026-02-20T00:00:00.000Z'),
    updatedAt: new Date('2026-02-21T00:00:00.000Z'),
    cekKegiatanDelegasi: 'Berjalan sesuai rencana',
    konsumsi: 'Nasi kotak',
    ...tambahan,
  } as LaporanSafariRow
}

const DASAR = {
  jenis: 'II' as const,
  canEdit: false,
  canKirim: false,
  canHapus: false,
  closeHref: '/dashboard/safari/laporan?jenis=II',
  panitiaLabel: 'SD-03 — Panitia Safari Daerah Surabaya',
}

beforeEach(() => {
  push.mockReset()
  replace.mockReset()
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(
  status: 'DRAFT' | 'DIKIRIM' = 'DRAFT',
  extra: Record<string, unknown> = {},
  isian: Record<string, unknown> = {},
) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<LaporanDetailDialog row={baris(status, isian)} {...DASAR} {...extra} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('LaporanDetailDialog', () => {
  it('menampilkan judul resmi laporan, periode, dan isian field jenis II', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Laporan II')
    expect(document.body.textContent).toContain('Cek Kegiatan Delegasi')
    expect(document.body.textContent).toContain('Berjalan sesuai rencana')
    expect(document.body.textContent).toContain('1448H')
    await act(async () => root.unmount())
  })

  it('meta panitia memakai label, bukan id mentah', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('SD-03 — Panitia Safari Daerah Surabaya')
    expect(document.body.textContent).not.toContain('pan1')
    await act(async () => root.unmount())
  })

  it('badge status mengikuti keadaan: Draft atau Terkirim', async () => {
    const { root } = await mount('DRAFT')
    expect(document.body.textContent).toContain('Draft')
    await act(async () => root.unmount())
    document.body.innerHTML = ''
    const lain = await mount('DIKIRIM')
    expect(document.body.textContent).toContain('Terkirim')
    await act(async () => lain.root.unmount())
  })

  it('tanpa hak: tidak ada tombol Ubah', async () => {
    const { root } = await mount()
    expect(document.body.textContent).not.toContain('Ubah')
    await act(async () => root.unmount())
  })

  it('berhak mengubah: tombol Ubah memakai href yang diberikan', async () => {
    const { root } = await mount('DRAFT', {
      canEdit: true,
      editHref: '/dashboard/safari/laporan?jenis=II&edit=l1',
    })
    const tautan = Array.from(document.querySelectorAll('a')).find((a) => a.textContent === 'Ubah')
    expect(tautan).toBeTruthy()
    expect(tautan?.getAttribute('href')).toBe('/dashboard/safari/laporan?jenis=II&edit=l1')
    await act(async () => root.unmount())
  })

  it('menutup dialog memakai replace, bukan push', async () => {
    const { root } = await mount()
    const tombolTutup = document.querySelector('[data-slot="dialog-close"]') as HTMLButtonElement
    await act(async () => {
      tombolTutup.click()
    })
    expect(replace).toHaveBeenCalledWith('/dashboard/safari/laporan?jenis=II')
    expect(push).not.toHaveBeenCalled()
    await act(async () => root.unmount())
  })

  it('navigasi sebelumnya/berikutnya memakai replace dengan href yang diberikan', async () => {
    const { root } = await mount('DRAFT', {
      prevHref: '/dashboard/safari/laporan?jenis=II&detail=l0',
      nextHref: '/dashboard/safari/laporan?jenis=II&detail=l2',
      posisi: 1,
      total: 3,
    })
    expect(document.body.textContent).toContain('1 dari 3')
    const tombol = Array.from(document.querySelectorAll('button')).filter((b) =>
      /Sebelumnya|Berikutnya/.test(b.textContent ?? ''),
    ) as HTMLButtonElement[]
    await act(async () => {
      tombol[1]!.click()
    })
    expect(replace).toHaveBeenCalledWith('/dashboard/safari/laporan?jenis=II&detail=l2')
    expect(push).not.toHaveBeenCalled()
    expect(document.body.textContent).toContain('Navigasi mengikuti halaman daftar saat ini.')
    await act(async () => root.unmount())
  })

  it('destruktif terlipat di balik disclosure "Hapus…" yang tertutup default', async () => {
    const { root } = await mount('DRAFT', { canKirim: true, canHapus: true })
    // Aksi utama (Kirim) tetap terlihat saat footer tertutup.
    expect(document.body.textContent).toContain('Kirim')
    // Input alasan / tombol hapus belum ada di DOM sebelum disclosure dibuka.
    expect(document.querySelector('input[name="alasan"]')).toBeNull()
    expect(document.body.textContent).not.toContain('Aksi berbahaya')
    const pemicu = Array.from(document.querySelectorAll('button')).find((b) => b.textContent === 'Hapus…')
    expect(pemicu).toBeTruthy()
    expect(pemicu?.getAttribute('aria-expanded')).toBe('false')
    await act(async () => {
      pemicu!.click()
    })
    expect(pemicu?.getAttribute('aria-expanded')).toBe('true')
    expect(document.body.textContent).toContain('Aksi berbahaya')
    expect(document.body.textContent).toContain('Hapus Draft')
    await act(async () => root.unmount())
  })

  it('isian tampil terbaca: angka berpemisah id-ID, yang kosong jadi tanda hubung', async () => {
    const { root } = await mount('DRAFT', { jenis: 'I' }, {
      jumlahDelegasiWajib: 12345,
      jumlahDelegasiNonWajib: null,
      titikMukim: '',
    })
    expect(document.body.textContent).toContain('12.345')
    expect(document.body.textContent).not.toContain('12345')
    expect(document.body.textContent).not.toContain('null')
    await act(async () => root.unmount())
  })
})
