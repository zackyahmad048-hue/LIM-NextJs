import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const src = readFileSync(path.join(__dirname, 'delegasi-panel.tsx'), 'utf8')
const srcEditForm = readFileSync(path.join(__dirname, '../components/delegasi-edit-form.tsx'), 'utf8')

describe('panel delegasi (tab di hub /dashboard/safari/delegasi)', () => {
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

  it('mobile: tabel pakai ReuiDataTable (kartu < md) dan filter via FilterBar', () => {
    expect(src).toContain('DelegasiTable')
    expect(src).toContain('FilterBar')
    expect(src).toContain('activeFilters')
  })

  describe('form ubah (?edit=)', () => {
    it('baris yang diedit diambil dengan id lewat query terpisah, bukan dari rows halaman', () => {
      expect(src).toContain('getDelegasiUntukEdit(actor, editId)')
      expect(src).not.toContain('rows.find')
    })

    it('tautan Ubah membawa filter + halaman yang sedang tampil', () => {
      expect(src).toContain('queryStringFilterDelegasi(filter, { edit: id })')
      // Tautan ubah dibangun di panel lalu diteruskan ke tabel (kartu/desktop).
      expect(src).toContain('tautanUbah(d.id)')
      // Tidak lagi membangun ?edit= tanpa filter.
      expect(src).not.toContain('?edit=${d.id}')
    })

    it('tombol Batal dan pesan penolakan kembali ke daftar dengan filter yang sama', () => {
      expect(src).toContain('href={tautanDaftar}')
      expect(src).toContain('Kembali ke daftar')
    })

    it('form simpan membawa kembali (filter + halaman) untuk action', () => {
      // Form ubah hidup di DelegasiEditForm (client) agar error per-field tampil.
      expect(src).toContain('<DelegasiEditForm editing={editing}')
      expect(srcEditForm).toContain('name="kembali"')
    })
  })
})