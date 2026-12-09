import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import { KODE_INDEKS, type KodeIndeksRow } from './seed-data'

// Urutkan secara topologi: PP dulu, lalu turunan
function topologicalSort(rows: KodeIndeksRow[]): KodeIndeksRow[] {
  const result: KodeIndeksRow[] = []
  const visited = new Set<string>()
  const map = new Map<string, KodeIndeksRow | undefined>()

  for (const row of rows) {
    map.set(row.kodeIndeks, row)
  }

  function visit(row: KodeIndeksRow | undefined) {
    if (!row || visited.has(row.kodeIndeks)) return
    visited.add(row.kodeIndeks)
    if (row.parentKode) {
      visit(map.get(row.parentKode))
    }
    result.push(row)
  }

  for (const row of rows) {
    visit(row)
  }

  return result
}

async function main() {
  console.log('🌱 Starting fresh-start seed...')

  console.log(`📊 Seeding ${KODE_INDEKS.length} kode indeks kepanliaian...`)

  // Hapus data lama
  await freshPrisma.panitiaSafariDaerah.deleteMany()
  console.log('🗑️  Deleted existing panitia')

  // Urutkan: PP dulu (tanpa parent), lalu turunan
  const sorted = topologicalSort(KODE_INDEKS)

  // Buat semua dulu tanpa parentId
  for (const row of sorted) {
    await freshPrisma.panitiaSafariDaerah.create({
      data: {
        kodeIndeks: row.kodeIndeks,
        nama: row.nama,
        tingkat: row.tingkat,
        // parentId ditaruh nanti karena FK harus ada dulu
      },
    })
  }
  console.log(`✅ Seeding kode indeks selesai: ${sorted.length} entri`)

  // Sekarang update parentId semua yang punya parent
  for (const row of sorted.filter(r => r.parentKode)) {
    const parent = await freshPrisma.panitiaSafariDaerah.findUnique({
      where: { kodeIndeks: row.parentKode! },
      select: { id: true },
    })
    if (parent) {
      await freshPrisma.panitiaSafariDaerah.update({
        where: { kodeIndeks: row.kodeIndeks },
        data: { parentId: parent.id },
      })
    }
  }
  console.log('🔗 parentId terupdate untuk hierarki')

  // Verifikasi
  const count = await freshPrisma.panitiaSafariDaerah.count()
  console.log(`📈 Total PanitiaSafariDaerah di DB: ${count}`)
}

main()
  .catch((error) => {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await freshPrisma.$disconnect()
  })