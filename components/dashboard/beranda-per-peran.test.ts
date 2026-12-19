import { describe, expect, it } from 'vitest'
import { Role } from '@/generated/client'
import { BERANDA_PER_PERAN } from './beranda-per-peran'

describe('BERANDA_PER_PERAN', () => {
  it('semua peran terpetakan persis sekali', () => {
    const semuaPeran = Object.values(Role) as string[]
    expect(Object.keys(BERANDA_PER_PERAN).sort()).toEqual([...semuaPeran].sort())
    for (const peran of semuaPeran) {
      expect(BERANDA_PER_PERAN[peran as Role], peran).toBeTruthy()
    }
  })

  it('peran Safari mendapat berandanya (PR-a)', () => {
    expect(BERANDA_PER_PERAN.DELEGASI_SAFARI_DAERAH).toBe('delegasi')
    expect(BERANDA_PER_PERAN.PANITIA_SAFARI_DAERAH).toBe('panitia')
  })

  it('PW/PC ke wilayah; PAC masih umum (RLS/tenant belum mendukung scope PAC)', () => {
    expect(BERANDA_PER_PERAN.PW).toBe('wilayah')
    expect(BERANDA_PER_PERAN.PC).toBe('wilayah')
    expect(BERANDA_PER_PERAN.PAC).toBe('umum')
    expect(BERANDA_PER_PERAN.ADMIN_BIDANG_SAFARI).toBe('admin-safari')
    expect(BERANDA_PER_PERAN.ADMIN_SEKRETARIAT).toBe('admin-safari')
    expect(BERANDA_PER_PERAN.OWNER).toBe('owner')
  })

  it('peran lain yang belum khusus jatuh ke beranda umum', () => {
    expect(BERANDA_PER_PERAN.GURU_BANTU).toBe('umum')
    expect(BERANDA_PER_PERAN.CONTENT_MANAGER).toBe('umum')
    expect(BERANDA_PER_PERAN.PONDOK_INTERNAL).toBe('umum')
  })
})
