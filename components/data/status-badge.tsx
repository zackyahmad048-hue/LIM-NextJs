import { Badge } from '@/components/reui/badge'
import { cn } from '@/lib/utils'

export type StatusBadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'muted'

const variantMap: Record<StatusBadgeVariant, 'secondary' | 'info' | 'success' | 'warning' | 'destructive' | 'outline'> = {
  neutral: 'secondary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'destructive',
  muted: 'outline',
}

// Pembungkus ReUI Badge: API varian domain dipertahankan, teks ikut standar 14px (size xl).
export function StatusBadge({ label, variant = 'neutral', className }: { label: string; variant?: StatusBadgeVariant; className?: string }) {
  return (
    <Badge
      variant={variantMap[variant]}
      radius="full"
      size="xl"
      className={cn('px-2.5', variant === 'muted' && 'bg-muted text-muted-foreground', className)}
    >
      {label}
    </Badge>
  )
}
