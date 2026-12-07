import { describe, it, expect } from 'vitest'
import { isPusatRole, isOrganizationalAccount, canAccessModule, getDataScope } from './permissions'

describe('isPusatRole', () => {
  it('true for pusat roles', () => {
    expect(isPusatRole('OWNER')).toBe(true)
    expect(isPusatRole('ADMIN_BIDANG_SAFARI')).toBe(true)
  })
  it('false for others', () => {
    expect(isPusatRole('PW')).toBe(false)
    expect(isPusatRole('GURU_BANTU')).toBe(false)
  })
})

describe('isOrganizationalAccount', () => {
  it('uses accountType when provided', () => {
    expect(isOrganizationalAccount('GURU_BANTU', 'ORGANIZATIONAL')).toBe(true)
    expect(isOrganizationalAccount('PW', 'PERSONAL')).toBe(false)
  })
  it('falls back to role list', () => {
    expect(isOrganizationalAccount('PW')).toBe(true)
    expect(isOrganizationalAccount('OWNER')).toBe(false)
  })
})

describe('canAccessModule', () => {
  it('OWNER can access all known modules', () => {
    expect(canAccessModule('OWNER', 'persuratan')).toBe(true)
    expect(canAccessModule('OWNER', 'falak')).toBe(true)
  })
  it('GURU_BANTU cannot access persuratan', () => {
    expect(canAccessModule('GURU_BANTU', 'persuratan')).toBe(false)
  })
  it('unknown module denied', () => {
    expect(canAccessModule('OWNER', 'nonexistent')).toBe(false)
  })
  it('PW cannot access cms', () => {
    expect(canAccessModule('PW', 'cms')).toBe(false)
  })
  it('PC cannot access pengguna', () => {
    expect(canAccessModule('PC', 'pengguna')).toBe(false)
  })
  it('GURU_BANTU cannot access safari', () => {
    expect(canAccessModule('GURU_BANTU', 'safari')).toBe(false)
  })
  it('LEMBAGA_EKSTERNAL cannot access cms', () => {
    expect(canAccessModule('LEMBAGA_EKSTERNAL', 'cms')).toBe(false)
  })
  it('PANITIA_SAFARI_DAERAH cannot access pesantren-ramadan', () => {
    expect(canAccessModule('PANITIA_SAFARI_DAERAH', 'pesantren-ramadan')).toBe(false)
  })
  it('PENGAJAR_PESANTREN_RAMADAN cannot access cms', () => {
    expect(canAccessModule('PENGAJAR_PESANTREN_RAMADAN', 'cms')).toBe(false)
  })
  it('CONTENT_MANAGER cannot access wajib-khidmah', () => {
    expect(canAccessModule('CONTENT_MANAGER', 'wajib-khidmah')).toBe(false)
  })
  it('ADMIN_BIDANG_SAFARI cannot access pengguna', () => {
    expect(canAccessModule('ADMIN_BIDANG_SAFARI', 'pengguna')).toBe(false)
  })
  it('ADMIN_BIDANG_PESANTREN_RAMADAN cannot access pengguna', () => {
    expect(canAccessModule('ADMIN_BIDANG_PESANTREN_RAMADAN', 'pengguna')).toBe(false)
  })
  it('PUSAT roles can access their own modules', () => {
    expect(canAccessModule('ADMIN_SEKRETARIAT', 'persuratan')).toBe(true)
    expect(canAccessModule('TIM_WAJIB_KHIDMAH', 'wajib-khidmah')).toBe(true)
    expect(canAccessModule('CONTENT_MANAGER', 'cms')).toBe(true)
    expect(canAccessModule('ADMIN_BIDANG_SAFARI', 'safari')).toBe(true)
    expect(canAccessModule('ADMIN_BIDANG_PESANTREN_RAMADAN', 'pesantren-ramadan')).toBe(true)
  })
  it('PW and PC can access wilayah modules', () => {
    expect(canAccessModule('PW', 'safari')).toBe(true)
    expect(canAccessModule('PC', 'pesantren-ramadan')).toBe(true)
    expect(canAccessModule('PW', 'daerah-binaan')).toBe(true)
    expect(canAccessModule('PC', 'dakwah-digital')).toBe(true)
  })
  it('self roles can access personal modules', () => {
    expect(canAccessModule('GURU_BANTU', 'wajib-khidmah')).toBe(true)
    expect(canAccessModule('LEMBAGA_EKSTERNAL', 'wajib-khidmah')).toBe(true)
    expect(canAccessModule('DELEGASI_SAFARI_DAERAH', 'safari')).toBe(true)
    expect(canAccessModule('PANITIA_SAFARI_DAERAH', 'safari')).toBe(true)
    expect(canAccessModule('PENGAJAR_PESANTREN_RAMADAN', 'pesantren-ramadan')).toBe(true)
  })
})

describe('getDataScope', () => {
  it('GLOBAL for pusat roles', () => {
    expect(getDataScope('OWNER')).toBe('GLOBAL')
    expect(getDataScope('CONTENT_MANAGER')).toBe('GLOBAL')
  })
  it('ORGANIZATIONAL for organizational accounts', () => {
    expect(getDataScope('PC')).toBe('ORGANIZATIONAL')
    expect(getDataScope('GURU_BANTU', 'ORGANIZATIONAL')).toBe('ORGANIZATIONAL')
  })
  it('PERSONAL for other personal accounts', () => {
    expect(getDataScope('GURU_BANTU')).toBe('PERSONAL')
    expect(getDataScope('DELEGASI_SAFARI_DAERAH', 'PERSONAL')).toBe('PERSONAL')
  })
})