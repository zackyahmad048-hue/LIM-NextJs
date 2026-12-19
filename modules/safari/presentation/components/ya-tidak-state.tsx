'use client'

import { useState } from 'react'
import { YaTidakField } from '@/components/forms/ya-tidak-field'

/**
 * YaTidakField dengan state lokal, untuk dipasang di dalam server component
 * (form delegasi). Tanpa ini pertanyaan ya/tidak tidak bisa terkendali, dan
 * pilihan pengguna hilang saat validasi mengembalikan isian.
 */
export function YaTidakState({
  name,
  label,
  defaultValue,
}: {
  name: string
  label: string
  defaultValue?: boolean
}) {
  const [value, setValue] = useState<boolean | undefined>(defaultValue)
  return <YaTidakField name={name} label={label} value={value} onValueChange={setValue} />
}