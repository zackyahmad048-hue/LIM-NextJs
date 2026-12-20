import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FormAlert({ message, className }: { message?: string | null; className?: string }) {
  if (!message) return null
  return (
    <p role="alert" className={cn('flex items-start gap-2 text-sm font-medium text-destructive', className)}>
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </p>
  )
}
