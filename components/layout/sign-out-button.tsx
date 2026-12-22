'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export function SignOutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  return (
    <button
      type="button"
      aria-label={compact ? 'Keluar' : undefined}
      className={
        compact
          ? 'flex min-h-11 w-full items-center justify-center gap-2 rounded-md border px-2 text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 lg:justify-start lg:px-3'
          : 'rounded-md border px-3 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50'
      }
      disabled={pending}
      onClick={async () => {
        setPending(true)
        await authClient.signOut()
        router.push('/login')
        router.refresh()
      }}
    >
      {compact ? <LogOut aria-hidden className="size-5 shrink-0 lg:hidden" /> : null}
      <span className={compact ? 'sr-only lg:not-sr-only' : undefined}>
        {pending ? 'Keluar…' : 'Keluar'}
      </span>
    </button>
  )
}
