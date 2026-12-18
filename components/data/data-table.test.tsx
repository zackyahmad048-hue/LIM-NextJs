// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DataTable, type DataTableColumn } from './data-table'

interface Baris {
  id: string
  nama: string
  email: string
  kamar: string
}

const BARIS: Baris[] = [
  { id: 'd1', nama: 'Ahmad Fauzi', email: 'ahmad@lim.or.id', kamar: 'A12' },
  { id: 'd2', nama: 'Budi Santoso', email: 'budi@lim.or.id', kamar: 'B3' },
]

const KOLOM: DataTableColumn<Baris>[] = [
  { key: 'nama', header: 'Nama', render: (r) => r.nama, mobile: true },
  { key: 'email', header: 'Email akun', render: (r) => r.email },
  { key: 'kamar', header: 'Kamar', render: (r) => r.kamar },
]

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(rows: Baris[], columns: DataTableColumn<Baris>[] = KOLOM) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <DataTable columns={columns} rows={rows} getKey={(r) => r.id} emptyState={<p>Belum ada delegasi</p>} />,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('DataTable', () => {
  it('merender tabel dengan semua kolom dan setiap baris', async () => {
    const { container, root } = await mount(BARIS)
    const header = Array.from(container.querySelectorAll('th')).map((t) => t.textContent)
    expect(header).toEqual(['Nama', 'Email akun', 'Kamar'])
    expect(container.querySelectorAll('tbody tr')).toHaveLength(2)
    expect(container.textContent).toContain('ahmad@lim.or.id')
    await act(async () => root.unmount())
  })

  it('kartu layar sempit hanya memuat kolom yang ditandai mobile', async () => {
    const { container, root } = await mount(BARIS)
    const kartu = container.querySelectorAll('li')
    expect(kartu).toHaveLength(2)
    expect(kartu[0]!.querySelectorAll('dt')).toHaveLength(1)
    expect(kartu[0]!.textContent).toContain('Ahmad Fauzi')
    expect(kartu[0]!.textContent).not.toContain('ahmad@lim.or.id')
    await act(async () => root.unmount())
  })

  it('tanpa kolom mobile, kartu memuat semua kolom', async () => {
    const tanpaMobile = KOLOM.map((c) => ({ ...c, mobile: undefined }))
    const { container, root } = await mount(BARIS, tanpaMobile)
    expect(container.querySelector('li')!.querySelectorAll('dt')).toHaveLength(3)
    await act(async () => root.unmount())
  })

  it('baris kosong menampilkan empty state, bukan tabel', async () => {
    const { container, root } = await mount([])
    expect(container.querySelector('table')).toBeNull()
    expect(container.textContent).toContain('Belum ada delegasi')
    await act(async () => root.unmount())
  })
})
