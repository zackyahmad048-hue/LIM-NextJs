import { describe, it, expect } from 'vitest'
import { TAB_SAFARI, tabBoleh, tabYangBoleh } from './safari-tabs'

const KUNCI = TAB_SAFARI.map((t) => t.key)

describe('TAB_SAFARI', () => {
  it('memuat lima tab berurutan delegasi, panitia, basecamp, sidak, akun panitia', () => {
    expect(KUNCI).toEqual(['delegasi', 'panitia', 'basecamp', 'sidak', 'akun-panitia'])
  })

  it('setiap tab punya label dan judul', () => {
    for (const t of TAB_SAFARI) {
      expect(t.label, t.key).toBeTruthy()
      expect(t.judul, t.key).toBeTruthy()
      expect(t.roles.length, t.key).toBeGreaterThan(0)
    }
  })
})

describe('tabYangBoleh', () => {
  it('OWNER dan ADMIN_SEKRETARIAT melihat semua tab', () => {
    expect(tabYangBoleh('OWNER').map((t) => t.key)).toEqual(KUNCI)
    expect(tabYangBoleh('ADMIN_SEKRETARIAT').map((t) => t.key)).toEqual(KUNCI)
  })

  it('ADMIN_BIDANG_SAFARI melihat semua kecuali Akun panitia', () => {
    expect(tabYangBoleh('ADMIN_BIDANG_SAFARI').map((t) => t.key)).toEqual(
      KUNCI.filter((k) => k !== 'akun-panitia'),
    )
  })

  it('PW dan PC tidak melihat tab Akun panitia', () => {
    expect(tabYangBoleh('PW').map((t) => t.key)).not.toContain('akun-panitia')
    expect(tabYangBoleh('PC').map((t) => t.key)).not.toContain('akun-panitia')
  })

  it('panitia tidak melihat tab Panitia, Sidak, dan Akun panitia', () => {
    const kunci = tabYangBoleh('PANITIA_SAFARI_DAERAH').map((t) => t.key)
    expect(kunci).toEqual(['delegasi', 'basecamp'])
  })

  it('delegasi hanya melihat Delegasi dan Basecamp', () => {
    expect(tabYangBoleh('DELEGASI_SAFARI_DAERAH').map((t) => t.key)).toEqual(['delegasi', 'basecamp'])
  })

  it('role di luar Safari atau kosong tidak melihat tab apa pun', () => {
    expect(tabYangBoleh('GURU_BANTU')).toEqual([])
    expect(tabYangBoleh(undefined)).toEqual([])
    expect(tabYangBoleh(null)).toEqual([])
  })
})

describe('tabBoleh (penjaga URL manual)', () => {
  it('menolak tab yang tidak berhak walau URL diketik langsung', () => {
    expect(tabBoleh('PANITIA_SAFARI_DAERAH', 'sidak')).toBe(false)
    expect(tabBoleh('DELEGASI_SAFARI_DAERAH', 'sidak')).toBe(false)
    expect(tabBoleh('DELEGASI_SAFARI_DAERAH', 'panitia')).toBe(false)
    expect(tabBoleh('PW', 'akun-panitia')).toBe(false)
  })

  it('menerima tab yang berhak', () => {
    expect(tabBoleh('OWNER', 'akun-panitia')).toBe(true)
    expect(tabBoleh('PANITIA_SAFARI_DAERAH', 'delegasi')).toBe(true)
    expect(tabBoleh('DELEGASI_SAFARI_DAERAH', 'basecamp')).toBe(true)
  })

  it('tab tak dikenal selalu ditolak', () => {
    expect(tabBoleh('OWNER', 'tab-hantu')).toBe(false)
    expect(tabBoleh('OWNER', '')).toBe(false)
  })
})
