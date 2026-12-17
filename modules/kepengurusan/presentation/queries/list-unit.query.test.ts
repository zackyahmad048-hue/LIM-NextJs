import { describe, it, expect, vi } from 'vitest'

const listMock = vi.hoisted(() => vi.fn())

vi.mock('@/modules/kepengurusan/infrastructure/prisma-unit.repository', () => ({
  PrismaUnitRepository: class {
    list = listMock
  },
}))

import { listUnitOptions } from './list-unit.query'

describe('listUnitOptions', () => {
  it('label "tingkat nama" dan urut tingkat lalu nama', async () => {
    listMock.mockResolvedValue([
      { id: 'c2', namaUnit: 'Jember', levelCode: 'PC.II.1', tingkat: 'PC' },
      { id: 'p1', namaUnit: 'Jawa Timur', levelCode: 'PW.I', tingkat: 'PW' },
      { id: 'c1', namaUnit: 'Kediri', levelCode: 'PC.I.1', tingkat: 'PC' },
      { id: 'pp', namaUnit: 'Pengurus Pusat', levelCode: 'PP', tingkat: 'PP' },
    ])

    const options = await listUnitOptions()

    expect(options).toEqual([
      { id: 'pp', label: 'PP Pengurus Pusat', tingkat: 'PP' },
      { id: 'p1', label: 'PW Jawa Timur', tingkat: 'PW' },
      { id: 'c2', label: 'PC Jember', tingkat: 'PC' },
      { id: 'c1', label: 'PC Kediri', tingkat: 'PC' },
    ])
  })
})
