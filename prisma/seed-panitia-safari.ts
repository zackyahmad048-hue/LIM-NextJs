import { KODE_INDEKS, type KodeIndeksRow } from './seed-panitia-safari-data'

export type PanitiaDb = {
  panitiaSafariDaerah: {
    upsert: (args: {
      where: { kodeIndeks: string }
      update: { nama: string; tingkat: KodeIndeksRow['tingkat'] }
      create: { kodeIndeks: string; nama: string; tingkat: KodeIndeksRow['tingkat'] }
    }) => Promise<unknown>
    findUnique: (args: {
      where: { kodeIndeks: string }
      select: { id: true }
    }) => Promise<{ id: string } | null>
    update: (args: {
      where: { kodeIndeks: string }
      data: { parentId: string }
    }) => Promise<unknown>
  }
}

function topologicalSort(rows: KodeIndeksRow[]): KodeIndeksRow[] {
  const result: KodeIndeksRow[] = []
  const visited = new Set<string>()
  const map = new Map(rows.map((row) => [row.kodeIndeks, row]))

  function visit(row: KodeIndeksRow | undefined) {
    if (!row || visited.has(row.kodeIndeks)) return
    visited.add(row.kodeIndeks)
    if (row.parentKode) visit(map.get(row.parentKode))
    result.push(row)
  }

  for (const row of rows) visit(row)
  return result
}

export { topologicalSort }

export async function seedPanitiaSafari(db?: PanitiaDb): Promise<number> {
  const client = db ?? ((await import('@/lib/prisma')).prisma as unknown as PanitiaDb)
  const sorted = topologicalSort(KODE_INDEKS)

  for (const row of sorted) {
    await client.panitiaSafariDaerah.upsert({
      where: { kodeIndeks: row.kodeIndeks },
      update: { nama: row.nama, tingkat: row.tingkat },
      create: { kodeIndeks: row.kodeIndeks, nama: row.nama, tingkat: row.tingkat },
    })
  }

  for (const row of sorted.filter((r) => r.parentKode)) {
    const parent = await client.panitiaSafariDaerah.findUnique({
      where: { kodeIndeks: row.parentKode! },
      select: { id: true },
    })
    if (parent) {
      await client.panitiaSafariDaerah.update({
        where: { kodeIndeks: row.kodeIndeks },
        data: { parentId: parent.id },
      })
    }
  }

  return sorted.length
}

async function main() {
  const { prisma } = await import('@/lib/prisma')
  const count = await seedPanitiaSafari(prisma)
  console.log(`✅ Seed PanitiaSafariDaerah: ${count} kode indeks`)
}

const isDirectRun = process.argv[1]?.includes('seed-panitia-safari')
if (isDirectRun) {
  main()
    .catch((error) => {
      console.error('❌ Seed PanitiaSafariDaerah gagal:', error)
      process.exit(1)
    })
    .finally(async () => {
      const { prisma } = await import('@/lib/prisma')
      await prisma.$disconnect()
    })
}
