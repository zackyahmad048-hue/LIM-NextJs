import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FormAlert({
  tone,
  message,
  className,
}: {
  tone: 'error' | 'success' | 'warning'
  message: string
  className?: string
}) {
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle
  const toneClass =
    tone === 'error'
      ? 'bg-destructive/10 text-destructive'
      : tone === 'success'
        ? 'bg-success/10 text-success'
        : 'bg-warning/10 text-warning'

  return (
    <p
      role={tone === 'success' ? 'status' : 'alert'}
      className={cn('flex items-start gap-1.5 rounded-xl p-3 text-sm', toneClass, className)}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </p>
  )
}
