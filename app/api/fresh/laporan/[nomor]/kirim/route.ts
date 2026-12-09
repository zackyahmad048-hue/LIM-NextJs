import { NextResponse } from 'next/server'
import { z } from 'zod'
import { kirimLaporanAction } from '@/modules/fresh-start/presentation/actions/kirim-laporan.action'
import { NOMOR_LAPORAN, type NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'

const bodySchema = z.object({
  panitiaSafariDaerahId: z.string().min(1),
  periode: z.string().min(1),
})

export async function POST(
  request: Request,
  { params }: { params: Promise<{ nomor: string }> }
) {
  try {
    const { nomor: rawNomor } = await params
    const angka = Number(rawNomor)
    if (!NOMOR_LAPORAN.includes(angka as NomorLaporan)) {
      return NextResponse.json({ ok: false, message: 'Nomor laporan tidak valid.' }, { status: 400 })
    }
    const nomor = angka as NomorLaporan

    const parsed = bodySchema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Parameter tidak valid.' }, { status: 400 })
    }

    const result = await kirimLaporanAction(
      nomor,
      parsed.data.panitiaSafariDaerahId,
      parsed.data.periode,
      { ok: false, message: '' },
    )

    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof Error && error.message.includes('FRESH_DATABASE_URL')) {
      return NextResponse.json({ ok: false, message: 'DB dev fresh-start tidak tersedia.' }, { status: 503 })
    }
    return NextResponse.json({ ok: false, message: 'Gagal mengirim laporan.' }, { status: 500 })
  }
}
