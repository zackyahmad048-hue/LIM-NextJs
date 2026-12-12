'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const MODES = [
  { value: 'demo', label: 'Demo data' },
  { value: 'worst', label: 'Worst case' },
  { value: 'empty', label: 'Empty' },
  { value: 'one', label: 'One' },
  { value: 'huge', label: '1,000 rows' },
] as const

// Toggle dev-only untuk break-ui (tidak pernah tampil di production).
export function BreakToggle({ current }: { current: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const pilih = (mode: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('data', mode)
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex w-fit flex-wrap justify-center gap-1 rounded-full bg-neutral-800 p-1 shadow-lg">
      {MODES.map((mode) => (
        <button
          key={mode.value}
          type="button"
          onClick={() => pilih(mode.value)}
          className={
            mode.value === current
              ? 'rounded-full bg-white px-3 py-1.5 text-xs font-medium text-neutral-900'
              : 'rounded-full px-3 py-1.5 text-xs font-medium text-neutral-300'
          }
        >
          {mode.label}
        </button>
      ))}
    </div>
  )
}
