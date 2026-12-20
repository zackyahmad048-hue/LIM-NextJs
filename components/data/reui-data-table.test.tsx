// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import type { ColumnDef } from '@tanstack/react-table'
import { ReuiDataTable, type DataGridFeatures } from './reui-data-table'

interface Baris {
  id: string
  nama: string
  email: string
}

const BARIS: Baris[] = [
  { id: 'd1', nama: 'Delegasi Contoh 1', email: 'satu@contoh.test' },
  { id: 'd2', nama: 'Delegasi Contoh 2', email: 'dua@contoh.test' },
]

const KOLOM: ColumnDef<DataGridFeatures, Baris>[] = [
  { accessorKey: 'nama', header: 'Nama' },
  { accessorKey: 'email', header: 'Email' },
]

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  if (!globalThis.ResizeObserver) {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  }
  // jsdom tidak punya Web Animations API; ScrollArea Base UI memanggilnya saat cleanup.
  if (!Element.prototype.getAnimations) {
    Element.prototype.getAnimations = () => []
  }
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(data: Baris[] = BARIS) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<ReuiDataTable columns={KOLOM} data={data} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('ReuiDataTable', () => {
  it('merender tabel desktop (tersembunyi di bawah md)', async () => {
    const { container, root } = await mount()
    const table = container.querySelector('table')
    expect(table).not.toBeNull()
    const card = table!.closest('[data-slot="card"]')!
    expect(card.className).toContain('hidden')
    expect(card.className).toContain('md:block')
    expect(container.textContent).toContain('Nama')
    expect(container.textContent).toContain('Delegasi Contoh 1')
    await act(async () => root.unmount())
  })

  it('merender kartu mobile berisi label dan nilai tiap baris', async () => {
    const { container, root } = await mount()
    const kartu = container.querySelector('[data-slot="reui-data-table-cards"]')!
    expect(kartu.className).toContain('md:hidden')
    expect(kartu.querySelectorAll('li')).toHaveLength(2)
    const pertama = kartu.querySelector('li')!
    expect(pertama.textContent).toContain('Nama')
    expect(pertama.textContent).toContain('Delegasi Contoh 1')
    expect(pertama.textContent).toContain('satu@contoh.test')
    await act(async () => root.unmount())
  })

  it('data kosong tidak menampilkan kartu', async () => {
    const { container, root } = await mount([])
    expect(container.querySelectorAll('[data-slot="reui-data-table-cards"] li')).toHaveLength(0)
    await act(async () => root.unmount())
  })

  it('mobileRole title/actions/hidden: judul kartu, aksi di bawah, kolom tersembunyi', async () => {
    const kolom: ColumnDef<DataGridFeatures, Baris>[] = [
      { accessorKey: 'nama', header: 'Nama', meta: { mobileRole: 'title' } },
      { accessorKey: 'email', header: 'Email', meta: { mobileLabel: 'Surel' } },
      { id: 'rahasia', header: 'Rahasia', accessorFn: () => 'x', meta: { mobileHidden: true } },
      { id: 'actions', header: 'Aksi', cell: () => <button type="button">Ubah</button>, meta: { mobileRole: 'actions' } },
    ]
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(<ReuiDataTable columns={kolom} data={BARIS} />)
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const kartu = container.querySelector('[data-slot="reui-data-table-cards"] li')!
    // title rendered as card title, not dt/dd
    expect(kartu.querySelector('p')?.textContent).toContain('Delegasi Contoh 1')
    expect(kartu.textContent).not.toContain('Nama') // title label not shown as dt
    // mobileLabel used
    expect(kartu.textContent).toContain('Surel')
    expect(kartu.textContent).not.toContain('Email')
    // hidden column not shown
    expect(kartu.textContent).not.toContain('Rahasia')
    // actions in actions slot
    const actions = kartu.querySelector('[data-slot="reui-data-table-card-actions"]')!
    expect(actions).toBeTruthy()
    expect(actions.textContent).toContain('Ubah')
    await act(async () => root.unmount())
  })
})
