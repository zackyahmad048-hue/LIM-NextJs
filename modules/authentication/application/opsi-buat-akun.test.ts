import { describe, it, expect, vi } from 'vitest'

const listMock = vi.hoisted(() => vi.fn())

vi.mock('@/modules/kepengurusan/infrastructure/prisma-unit.repository', () => ({
  PrismaUnitRepository: class {
    list = listMock
  },
}))

import { listOpsiBuatAkun } from './opsi-buat-akun'

const units = [
  { id: 'pp', namaUnit: 'Pengurus Pusat', tingkat: 'PP', levelCode: 'PP' },
  { id: 'pw', namaUnit: 'Jawa Timur', tingkat: 'PW', levelCode: 'PW.I' },
  { id: 'pc', namaUnit: 'Kediri', tingkat: 'PC', levelCode: 'PC.I.1' },
]

describe('listOpsiBuatAkun', () => {
  it('PONDOK_INTERNAL tidak bisa dibuat dari form ini', async () => {
    listMock.mockResolvedValue(units)

    const opsi = await listOpsiBuatAkun()

    expect(opsi.map((o) => o.value)).not.toContain('PONDOK_INTERNAL')
  })

  it('panitia dibuat di Pengguna, delegasi tetap di modul Safari', async () => {
    listMock.mockResolvedValue(units)

    const opsi = await listOpsiBuatAkun()

    expect(opsi.map((o) => o.value)).toContain('PANITIA_SAFARI_DAERAH')
    expect(opsi.map((o) => o.value)).not.toContain('DELEGASI_SAFARI_DAERAH')
  })

  it('peran PW hanya mendapat unit tingkat PW', async () => {
    listMock.mockResolvedValue(units)

    const opsi = await listOpsiBuatAkun()
    const pw = opsi.find((o) => o.value === 'PW')

    expect(pw?.butuhUnit).toBe(true)
    expect(pw?.opsiUnit.map((u) => u.label)).toEqual(['PW Jawa Timur'])
  })

  it('peran biasa tidak meminta unit', async () => {
    listMock.mockResolvedValue(units)

    const opsi = await listOpsiBuatAkun()
    const guru = opsi.find((o) => o.value === 'GURU_BANTU')

    expect(guru?.butuhUnit).toBe(false)
    expect(guru?.opsiUnit).toEqual([])
  })
})
