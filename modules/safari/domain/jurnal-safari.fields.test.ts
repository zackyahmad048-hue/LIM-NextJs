import { describe, expect, it } from 'vitest'
import { JURNAL_FIELD_KHUSUS, JURNAL_SECTIONS } from './jurnal-safari.fields'
import { jurnalFields } from './jurnal-safari.schema'

describe('field form jurnal', () => {
  it('nama field form sama persis dengan field skema', () => {
    const namaForm = [
      ...JURNAL_SECTIONS.flatMap((section) => section.fields.map((field) => field.name)),
      ...JURNAL_FIELD_KHUSUS,
    ].sort()
    const namaSkema = Object.keys(jurnalFields.shape).sort()
    expect(namaForm).toEqual(namaSkema)
  })
})
