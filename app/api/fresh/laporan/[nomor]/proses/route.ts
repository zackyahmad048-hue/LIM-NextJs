import { NextResponse } from 'next/server'
import { prosesLaporanAction } from '@/modules/fresh-start/presentation/actions/proses-laporan.action'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ nomor: string }> }
) {
  const { nomor: rawNomor } = await params
  const nomor = Number(rawNomor) as 1 | 2 | 3 | 4 | 5

  if (![1, 2, 3, 4, 5].includes(nomor)) {
    return NextResponse.json({ ok: false, message: 'Nomor laporan tidak valid.' }, { status: 400 })
  }

  const body = await request.json()
  const { periode, action } = body

  if (!periode || !['TERIMA', 'TOLAK'].includes(action)) {
    return NextResponse.json({ ok: false, message: 'Parameter tidak valid.' }, { status: 400 })
  }

  const result = await prosesLaporanAction(nomor, periode, action as 'TERIMA' | 'TOLAK', { ok: false, message: '' }, undefined)

  return NextResponse.json(result)
}