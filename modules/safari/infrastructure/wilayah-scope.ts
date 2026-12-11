// Scope wilayah PW/PC/Panitia: gabungkan filter pemanggil dengan scope
// provinsi/kabupaten unit secara AND — tanpa menimpa/mengmutasi where asal.
// Fail-closed: unit tanpa titik mukim/dakwah sama sekali tidak melihat apa pun.

export type WilayahScope = {
  provinsiList: string[]
  kabupatenList: string[]
}

export type WilayahScopeKind = 'direct' | 'delegasi' | 'delegasiRelasi'

function bagianRelasi(scope: WilayahScope): Record<string, unknown> {
  const titikMukim: Record<string, unknown> = {}
  const titikDakwah: Record<string, unknown> = {}
  if (scope.provinsiList.length > 0) {
    titikMukim.provinsi = { in: scope.provinsiList }
    titikDakwah.provinsi = { in: scope.provinsiList }
  }
  if (scope.kabupatenList.length > 0) {
    titikMukim.kabupaten = { in: scope.kabupatenList }
    titikDakwah.kabupaten = { in: scope.kabupatenList }
  }
  return { OR: [{ titikMukim }, { titikDakwah }] }
}

export function gabungWilayahScope<T extends object>(
  where: T,
  scope: WilayahScope,
  kind: WilayahScopeKind,
): T {
  const kosong = scope.provinsiList.length === 0 && scope.kabupatenList.length === 0

  let scopePart: Record<string, unknown>
  if (kosong) {
    scopePart = { id: { in: [] } }
  } else if (kind === 'direct') {
    const parts: Record<string, unknown>[] = []
    if (scope.provinsiList.length > 0) parts.push({ provinsi: { in: scope.provinsiList } })
    if (scope.kabupatenList.length > 0) parts.push({ kabupaten: { in: scope.kabupatenList } })
    scopePart = parts.length === 1 ? parts[0] : { AND: parts }
  } else if (kind === 'delegasi') {
    scopePart = bagianRelasi(scope)
  } else {
    scopePart = { delegasi: bagianRelasi(scope) }
  }

  const prevAnd = (where as { AND?: unknown }).AND
  const andList = [...(prevAnd ? (Array.isArray(prevAnd) ? prevAnd : [prevAnd]) : []), scopePart]
  return { ...(where as Record<string, unknown>), AND: andList } as T
}
