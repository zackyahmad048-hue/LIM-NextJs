// Seed kode indeks ke DB dev (ADR-014). Jalankan dengan bun setelah prisma generate
// untuk schema prisma/fresh-start/schema.prisma. Idempotent.
import assert from 'node:assert/strict'
import { PrismaClient } from '../generated/fresh-start-client/index.js'
import { KODE_INDEKS } from './seed-data.ts'

// Self-check sumber data: kode unik, induk ada, koreksi Jabar/Jabodetabek/PC.IX benar.
const kodeSet = new Set(KODE_INDEKS.map((r) => r.kodeIndeks))
assert.equal(kodeSet.size, KODE_INDEKS.length, 'kodeIndeks harus unik')
for (const row of KODE_INDEKS) {
  if (row.parentKode) assert.ok(kodeSet.has(row.parentKode), `induk tidak ada: ${row.parentKode}`)
}
assert.equal(KODE_INDEKS.filter((r) => r.kodeIndeks.startsWith('PC.IV.')).length, 10, 'Jabar harus PC.IV.1-10')
assert.equal(KODE_INDEKS.filter((r) => r.kodeIndeks.startsWith('PC.V.')).length, 7, 'Jabodetabek harus PC.V.1-7')
assert.equal(KODE_INDEKS.filter((r) => r.kodeIndeks.startsWith('PC.IX.')).length, 2, 'PC.IX hanya Lombok & Batam')
assert.equal(KODE_INDEKS.length, 130, 'jumlah kode indeks berubah dari sumber pemilik proyek')

const prisma = new PrismaClient()

try {
  const roots = KODE_INDEKS.filter((r) => !r.parentKode)
  const children = KODE_INDEKS.filter((r) => r.parentKode)

  for (const row of roots) {
    await prisma.panitiaSafariDaerah.upsert({
      where: { kodeIndeks: row.kodeIndeks },
      create: { kodeIndeks: row.kodeIndeks, nama: row.nama, tingkat: row.tingkat },
      update: { nama: row.nama, tingkat: row.tingkat },
    })
  }

  for (const row of children) {
    const parent = await prisma.panitiaSafariDaerah.findUnique({
      where: { kodeIndeks: row.parentKode },
      select: { id: true },
    })
    assert.ok(parent, `induk belum terseed: ${row.parentKode}`)
    await prisma.panitiaSafariDaerah.upsert({
      where: { kodeIndeks: row.kodeIndeks },
      create: { kodeIndeks: row.kodeIndeks, nama: row.nama, tingkat: row.tingkat, parentId: parent.id },
      update: { nama: row.nama, tingkat: row.tingkat, parentId: parent.id },
    })
  }

  const total = await prisma.panitiaSafariDaerah.count()
  console.log(`Seed selesai: ${total} baris PanitiaSafariDaerah di DB dev.`)
} finally {
  await prisma.$disconnect()
}
