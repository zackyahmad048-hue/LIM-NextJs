import { NextResponse } from 'next/server'
import { kirimLaporanAction } from '@/modules/fresh-start/presentation/actions/kirim-laporan.action'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ nomor: string }> }
) {
  try {
    const { nomor: rawNomor } = await params
    const nomor = Number(rawNomor) as 1 | 2 | 3 | 4 | 5

    if (![1, 2, 3, 4, 5].includes(nomor)) {
      return NextResponse.json({ ok: false, message: 'Nomor laporan tidak valid.' }, { status: 400 })
    }

    const body = await request.json()
    const { periode } = body

    const result = await kirimLaporanAction(nomor, periode, { ok: false, message: '' })

    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof Error && error.message.includes('FRESH_DATABASE_URL')) {
      return NextResponse.json({ ok: false, message: 'DB dev fresh-start tidak tersedia.' }, { status: 503 })
    }
    throw error
  }
}