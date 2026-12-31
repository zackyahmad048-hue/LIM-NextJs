import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Reveal } from '@/components/motion/reveal'
import { RevealUp } from '@/components/motion/reveal-up'
import { MOTION } from '@/components/motion/motion-tokens'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export const metadata: Metadata = { title: 'Verifikasi Surat' }
// Halaman form kecil dengan redirect via ?kode — blocking render cukup
export const instant = false

// Tanpa JS: form GET → ?kode=… → redirect ke /verifikasi/{kode}
export default async function VerifikasiPage({ searchParams }: { searchParams: Promise<{ kode?: string }> }) {
  const { kode } = await searchParams
  const kodeTrim = (kode || '').trim()
  // abaikan jika kode hanya spasi; gunakan encodeURIComponent sebelum redirect
  if (kodeTrim) redirect(`/verifikasi/${encodeURIComponent(kodeTrim)}`)
  return (
    <div className="mx-auto max-w-xl px-5 py-10 sm:px-6 sm:py-12 lg:py-16">
      <RevealUp>
        <h1 className="text-[clamp(2rem,1.6rem+1.7vw,3rem)] leading-[1.12] font-semibold tracking-tight">Verifikasi Surat</h1>
      </RevealUp>
      <RevealUp delay={MOTION.staggerChildren}>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">Masukkan kode verifikasi pada QR atau lembar surat.</p>
      </RevealUp>
      <Reveal delay={MOTION.staggerChildren * 2}>
        <form method="get" className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="kode">Kode verifikasi</Label>
            <Input
              id="kode"
              name="kode"
              required
              placeholder="Ketik atau tempel kode dari QR"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="h-11 border-muted-foreground/40 font-mono text-base"
            />
            <p className="mt-1 text-sm text-muted-foreground">Kode ada di bawah QR pada lembar surat.</p>
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Periksa surat
          </Button>
        </form>
      </Reveal>
    </div>
  )
}
