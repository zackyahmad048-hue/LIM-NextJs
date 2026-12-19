import { describe, expect, it } from 'vitest'
import { FIELD_YA_TIDAK, parseJurnalFields } from './parse-jurnal-fields'

function fd(entries: Record<string, string>): Record<string, FormDataEntryValue> {
  const form = new FormData()
  for (const [k, v] of Object.entries(entries)) form.append(k, v)
  return Object.fromEntries(form)
}

describe('parseJurnalFields', () => {
  it('mencakup semua field ya/tidak dan angka dari definisi field', () => {
    expect(FIELD_YA_TIDAK).toContain('kultumDilaksanakan')
    expect(FIELD_YA_TIDAK).toContain('baktiSosialDilaksanakan')
    expect(FIELD_YA_TIDAK).toHaveLength(13)
  })

  it('Ya dan Tidak terbaca sebagai boolean', () => {
    const hasil = parseJurnalFields(fd({ kultumDilaksanakan: 'true', imamSubuh: 'false' }))
    expect(hasil.kultumDilaksanakan).toBe(true)
    expect(hasil.imamSubuh).toBe(false)
  })

  it('checkbox lama ("on") masih terbaca', () => {
    expect(parseJurnalFields(fd({ kultumDilaksanakan: 'on' })).kultumDilaksanakan).toBe(true)
  })

  it('yang belum dijawab tetap undefined, bukan false (D18)', () => {
    const hasil = parseJurnalFields(fd({ imamAshar: 'false' }))
    expect(hasil.imamAshar).toBe(false)
    expect(hasil.imamDzuhur).toBeUndefined()
    expect('muasyarohDilaksanakan' in hasil).toBe(true)
  })

  it('angka kosong jadi undefined, angka terisi jadi Number', () => {
    expect(parseJurnalFields(fd({ jumlahSantriTpq: '' })).jumlahSantriTpq).toBeUndefined()
    expect(parseJurnalFields({}).jumlahSantriTpq).toBeUndefined()
    expect(parseJurnalFields(fd({ jumlahSantriTpq: '25' })).jumlahSantriTpq).toBe(25)
  })
})