// app/login/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { enterTransition, enterVariants } from '@/components/motion/motion-tokens'
import { authClient } from '@/lib/auth-client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)

    try {
      const { data, error } = await authClient.signIn.email({ email, password, rememberMe })

      if (error) {
        toast.error('Gagal masuk', {
          description: error.message || 'Periksa kembali email dan password Anda.',
        })
        return
      }

      if (data?.user) {
        toast.success('Berhasil masuk', {
          description: `Selamat datang kembali, ${data.user.name || 'Ustadz'}!`,
        })
        router.push('/dashboard')
        router.refresh()
      }
    } catch {
      toast.error('Terjadi kesalahan', {
        description: 'Silakan coba lagi dalam beberapa saat.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-6 sm:px-6 sm:py-4">
      <Link
        href="/"
        aria-label="Kembali ke beranda"
        className="absolute left-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:left-6 sm:top-6"
      >
        <ArrowLeft aria-hidden="true" className="h-5 w-5" />
      </Link>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-xs sm:max-w-sm"
        initial="hidden"
        animate="show"
        variants={enterVariants}
      >
        <Card className="rounded-xl border border-border bg-card shadow-lg">
          <CardHeader className="space-y-3 text-center">
            <div className="flex justify-center">
              <Image
                src="/logo_lim.svg"
                alt="Logo Lembaga Ittihadul Muballighin"
                width={64}
                height={71}
                priority
                unoptimized
                className="rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <CardTitle className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Masuk ke Dashboard
              </CardTitle>
              <CardDescription className="text-xs text-foreground/70 sm:text-base">
                Masukkan kredensial Anda untuk mengakses sistem LIM Digital Platform.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-medium text-foreground sm:text-md">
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
                    placeholder="nama@lim.or.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    autoComplete="email"
                    inputMode="email"
                    className="pl-10 pr-4"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs font-medium text-foreground sm:text-md">
                  Password
                </Label>
                <div className="relative">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    autoComplete="current-password"
                    className="pl-10 pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label="Tampilkan password"
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((v) => !v)}
                    disabled={isLoading}
                    className="absolute inset-y-0 right-0 h-full w-11 rounded-xl px-0 text-muted-foreground"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <Eye aria-hidden="true" className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember-me"
                    checked={rememberMe}
                    onCheckedChange={setRememberMe}
                    disabled={isLoading}
                    className="size-5"
                  />
                  <Label
                    htmlFor="remember-me"
                    className="flex min-h-11 cursor-pointer items-center text-xs font-normal text-foreground/85 sm:text-sm"
                  >
                    Ingat saya
                  </Label>
                </div>
                <Link
                  href="/lupa-password"
                  className="inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Lupa password?
                </Link>
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  size="sm"
                  disabled={isLoading}
                  className="w-full text-sm font-semibold"
                >
                  {isLoading ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    'Masuk'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Pesan tambahan - keluar dari card */}
      <motion.p
        className="relative z-10 mt-4 text-center text-xs text-muted-foreground sm:text-sm"
        initial="hidden"
        animate="show"
        variants={enterVariants}
        transition={enterTransition(0.15)}
      >
        Belum punya akun? Hubungi pengelola LIM untuk dibuatkan akun.
      </motion.p>
    </div>
  )
}
