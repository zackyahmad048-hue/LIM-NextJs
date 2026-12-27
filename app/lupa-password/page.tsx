// app/lupa-password/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, MailCheck, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { authClient } from '@/lib/auth-client'

export default function LupaPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [terkirim, setTerkirim] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)

    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: '/reset-password',
      })

      if (error) {
        toast.error('Gagal mengirim tautan', {
          description: error.message || 'Silakan coba lagi dalam beberapa saat.',
        })
        return
      }
      // Server selalu sukses agar keberadaan email tidak bocor (anti-enumerasi)
      setTerkirim(true)
    } catch {
      toast.error('Terjadi kesalahan', {
        description: 'Silakan coba lagi dalam beberapa saat.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
        <Link
          href="/"
          aria-label="Kembali ke beranda"
          title="Kembali ke beranda"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        </Link>
      </div>

      <div className="w-full max-w-md">
        <Card className="rounded-xl border border-border bg-card shadow-sm">
          <CardHeader className="space-y-3 text-center">
            <div className="flex justify-center">
              <Image
                src="/logo_lim.svg"
                alt="Logo Lembaga Ittihadul Muballighin"
                width={64}
                height={70}
                priority
                unoptimized
                className="rounded-lg"
              />
            </div>
            <div>
              <CardTitle className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                Lupa Password
              </CardTitle>
              <CardDescription className="mt-1 text-muted-foreground">
                Masukkan email Anda dan kami kirim tautan untuk mengatur ulang password.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            {terkirim ? (
              <div className="space-y-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary-text">
                  <MailCheck aria-hidden="true" className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Tautan reset telah dikirim</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Jika email terdaftar, tautan pengaturan ulang password sudah dikirim ke{' '}
                    <span className="font-medium text-foreground">{email}</span>. Periksa juga
                    folder spam Anda.
                  </p>
                </div>
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
                >
                  Kembali ke Masuk
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="email"
                      type="email"
                      inputMode="email"
                      placeholder="nama@lim.or.id"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                      className="pl-10"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      <>
                        Kirim Tautan Reset
                        <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-1 text-sm text-muted-foreground">
                  <span>Sudah ingat password Anda?</span>
                  <Link
                    href="/login"
                    className="inline-flex min-h-11 items-center font-medium text-primary-text transition-opacity hover:opacity-80"
                  >
                    Masuk di sini
                  </Link>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Dilindungi oleh sistem keamanan LIM Digital Platform.
        </p>
      </div>
    </div>
  )
}
