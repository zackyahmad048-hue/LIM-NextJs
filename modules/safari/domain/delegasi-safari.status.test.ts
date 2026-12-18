import { describe, it, expect } from 'vitest'
import { statusAkunDelegasi } from './delegasi-safari.status'

describe('statusAkunDelegasi', () => {
  it('delegasi AKTIF + akun aktif -> aktif', () => {
    expect(statusAkunDelegasi({ status: 'AKTIF', akunNonaktifAt: null, akunDihapusAt: null })).toBe('aktif')
  })

  it('delegasi non-AKTIF (GUGUR/SELESAI/IZIN) -> nonaktif', () => {
    for (const status of ['GUGUR', 'SELESAI', 'IZIN'] as const) {
      expect(statusAkunDelegasi({ status, akunNonaktifAt: null, akunDihapusAt: null })).toBe('nonaktif')
    }
  })

  it('akun dinonaktifkan -> nonaktif', () => {
    expect(statusAkunDelegasi({ status: 'AKTIF', akunNonaktifAt: new Date(), akunDihapusAt: null })).toBe('nonaktif')
  })

  it('akun dihapus -> nonaktif', () => {
    expect(statusAkunDelegasi({ status: 'AKTIF', akunNonaktifAt: null, akunDihapusAt: new Date() })).toBe('nonaktif')
  })
})