import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const src = readFileSync(path.join(__dirname, 'page.tsx'), 'utf8')

describe('halaman /dashboard/safari/delegasi', () => {
  it('hanya satu form tambah delegasi (DelegasiAkunForm) dipakai', () => {
    const occurrences = src.match(/<DelegasiAkunForm/g) ?? []
    expect(occurrences).toHaveLength(1)
  })

  it('tidak lagi merujuk action/query yang sudah dihapus', () => {
    expect(src).not.toContain('createDelegasiAction')
    expect(src).not.toContain('createDelegasiSafari')
    expect(src).not.toContain('list-kandidat-user-delegasi')
    expect(src).not.toContain('listKandidatUserDelegasi')
    expect(src).not.toContain('pakai akun yang sudah ada')
  })

  it('tabel daftar dan filter server-side hadir', () => {
    expect(src).toContain('Akun Delegasi Terdaftar')
    expect(src).toContain('parseFilterDelegasi')
    expect(src).toContain('method="get"')
    expect(src).toContain('Reset filter')
  })

  it('mobile: tabel bisa digeser horizontal', () => {
    expect(src).toContain('overflow-x-auto')
  })
})