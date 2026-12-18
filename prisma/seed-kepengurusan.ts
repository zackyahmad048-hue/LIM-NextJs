import { KODE_INDEKS, type KodeIndeksRow } from './seed-kepengurusan-data'

type TingkatUnit = Exclude<KodeIndeksRow['tingkat'], 'BIDANG_PP'>

export type KepengurusanDb = {
  unitOrganisasi: {
    upsert: (args: {
      where: { levelCode: string }
      update: { namaUnit: string; tingkat: TingkatUnit }
      create: { levelCode: string; namaUnit: string; tingkat: TingkatUnit }
    }) => Promise<unknown>
    findUnique: (args: {
      where: { levelCode: string }
      select: { id: true }
    }) => Promise<{ id: string } | null>
    update: (args: {
      where: { levelCode: string }
      data: { parentId: string }
    }) => Promise<unknown>
  }
  bidang: {
    upsert: (args: {
      where: { kodeBidang: string }
      update: { namaBidang: string; urutan: number }
      create: { kodeBidang: string; namaBidang: string; urutan: number }
    }) => Promise<unknown>
  }
}

function topologicalSort<T extends KodeIndeksRow>(rows: T[]): T[] {
  const result: T[] = []
  const visited = new Set<string>()
  const map = new Map(rows.map((row) => [row.kodeIndeks, row]))

  function visit(row: T | undefined) {
    if (!row || visited.has(row.kodeIndeks)) return
    visited.add(row.kodeIndeks)
    if (row.parentKode) visit(map.get(row.parentKode))
    result.push(row)
  }

  for (const row of rows) visit(row)
  return result
}

export { topologicalSort }

// ADR-018 PR-2: 121 kode kepengurusan -> UnitOrganisasi, 9 kode BIDANG_PP -> Bidang.
// Baris PanitiaSafariDaerah TIDAK dibuat dari daftar ini.
export async function seedKepengurusan(db?: KepengurusanDb): Promise<{ unitCount: number; bidangCount: number }> {
  const client = db ?? ((await import('@/lib/prisma')).prisma as unknown as KepengurusanDb)

  const bidangRows = KODE_INDEKS.filter((r) => r.tingkat === 'BIDANG_PP')
  for (const [i, row] of bidangRows.entries()) {
    await client.bidang.upsert({
      where: { kodeBidang: row.kodeIndeks },
      update: { namaBidang: row.nama, urutan: i + 1 },
      create: { kodeBidang: row.kodeIndeks, namaBidang: row.nama, urutan: i + 1 },
    })
  }

  const unitRows = KODE_INDEKS.filter((r) => r.tingkat !== 'BIDANG_PP') as Array<
    Omit<KodeIndeksRow, 'tingkat'> & { tingkat: TingkatUnit }
  >
  const sorted = topologicalSort(unitRows)

  for (const row of sorted) {
    await client.unitOrganisasi.upsert({
      where: { levelCode: row.kodeIndeks },
      update: { namaUnit: row.nama, tingkat: row.tingkat },
      create: { levelCode: row.kodeIndeks, namaUnit: row.nama, tingkat: row.tingkat },
    })
  }

  for (const row of sorted.filter((r) => r.parentKode)) {
    const parent = await client.unitOrganisasi.findUnique({
      where: { levelCode: row.parentKode! },
      select: { id: true },
    })
    if (parent) {
      await client.unitOrganisasi.update({
        where: { levelCode: row.kodeIndeks },
        data: { parentId: parent.id },
      })
    }
  }

  return { unitCount: unitRows.length, bidangCount: bidangRows.length }
}

async function main() {
  const { prisma } = await import('@/lib/prisma')
  const { unitCount, bidangCount } = await seedKepengurusan(prisma)
  console.log(`✅ Seed kepengurusan: ${unitCount} unit + ${bidangCount} bidang`)
}

const isDirectRun = process.argv[1]?.includes('seed-kepengurusan')
if (isDirectRun) {
  main()
    .catch((error) => {
      console.error('❌ Seed kepengurusan gagal:', error)
      process.exit(1)
    })
    .finally(async () => {
      const { prisma } = await import('@/lib/prisma')
      await prisma.$disconnect()
    })
}
