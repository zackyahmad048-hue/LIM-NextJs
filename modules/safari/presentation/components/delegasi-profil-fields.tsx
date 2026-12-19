'use client'

import { useState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FieldError } from '@/components/forms/action-form'
import { KELAS_DELEGASI_OPTIONS, UNIT_PONDOK_OPTIONS } from '@/modules/safari/domain/delegasi-safari.schema'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2'

/**
 * Klaster Pondok: Induk mengaktifkan Himpunan Pelajar dan menonaktifkan
 * Unit (dikirim kosong); Unit sebaliknya. Dipakai form tambah dan ubah.
 */
export function PondokFields({
  defaultJenis,
  defaultHimpunan,
  defaultUnit,
  errors,
}: {
  defaultJenis?: 'INDUK' | 'UNIT' | null
  defaultHimpunan?: string
  defaultUnit?: string
  errors?: Record<string, string[]>
}) {
  const [jenis, setJenis] = useState(defaultJenis ?? '')
  const [himpunan, setHimpunan] = useState(defaultHimpunan ?? '')
  const [unit, setUnit] = useState(defaultUnit ?? '')

  const pilihJenis = (v: string) => {
    setJenis(v)
    if (v === 'INDUK') setUnit('')
    if (v === 'UNIT') setHimpunan('')
  }

  return (
    <>
      <FormField label="Pondok" name="jenisPondok" required>
        <select name="jenisPondok" required value={jenis} onChange={(e) => pilihJenis(e.target.value)} className={inputClass}>
          <option value="">Pilih pondok</option>
          <option value="INDUK">Induk</option>
          <option value="UNIT">Unit</option>
        </select>
        <FieldError errors={errors} name="jenisPondok" />
      </FormField>
      <FormField label="Himpunan pelajar" name="himpunanPelajar" required={jenis === 'INDUK'}>
        <input
          name="himpunanPelajar"
          value={himpunan}
          onChange={(e) => setHimpunan(e.target.value)}
          disabled={jenis !== 'INDUK'}
          required={jenis === 'INDUK'}
          className={inputClass}
        />
        <FieldError errors={errors} name="himpunanPelajar" />
      </FormField>
      <FormField label="Unit pondok" name="unitPondok" required={jenis === 'UNIT'}>
        <select
          name="unitPondok"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          disabled={jenis !== 'UNIT'}
          required={jenis === 'UNIT'}
          className={inputClass}
        >
          <option value="">Pilih unit pondok</option>
          {UNIT_PONDOK_OPTIONS.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <FieldError errors={errors} name="unitPondok" />
      </FormField>
    </>
  )
}

/**
 * Klaster Kelas/Bagian: Bagian opsional dan nonaktif sampai Kelas dipilih.
 * Status delegasi dihitung server dari Kelas (statusDariKelas).
 */
export function KelasBagianFields({
  defaultKelas,
  defaultBagian,
  errors,
}: {
  defaultKelas?: string | null
  defaultBagian?: string | null
  errors?: Record<string, string[]>
}) {
  const [kelas, setKelas] = useState(defaultKelas ?? '')
  const [bagian, setBagian] = useState(defaultBagian ?? '')

  const pilihKelas = (v: string) => {
    setKelas(v)
    if (!v) setBagian('')
  }

  return (
    <>
      <FormField label="Kelas" name="kelas" required>
        <select name="kelas" required value={kelas} onChange={(e) => pilihKelas(e.target.value)} className={inputClass}>
          <option value="">Pilih kelas</option>
          {KELAS_DELEGASI_OPTIONS.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        <FieldError errors={errors} name="kelas" />
      </FormField>
      <FormField label="Bagian" name="bagian">
        <input
          name="bagian"
          value={bagian}
          onChange={(e) => setBagian(e.target.value)}
          disabled={!kelas}
          className={inputClass}
          placeholder={kelas ? 'Opsional' : 'Pilih Kelas dulu'}
        />
        <FieldError errors={errors} name="bagian" />
      </FormField>
    </>
  )
}
