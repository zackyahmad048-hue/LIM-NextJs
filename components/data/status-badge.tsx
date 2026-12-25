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

// Kamus status id-ID terpusat: enum/API tetap Inggris, tampilan tidak bocor.
const STATUS_LABELS: Record<string, string> = {
  DIKETIK: 'Diketik',
  DRAFT: 'Draf',
  REVIEW: 'Dalam tinjauan',
  PENDING_REVIEW: 'Menunggu tinjauan',
  APPROVED: 'Disetujui',
  SENT: 'Terkirim',
  ARCHIVED: 'Diarsipkan',
  PUBLISHED: 'Diterbitkan',
  DIAJUKAN: 'Diajukan',
  DIAKTIFKAN: 'Diaktifkan',
  DIPERPANJANG: 'Diperpanjang',
  SELESAI: 'Selesai',
  DICABUT: 'Dicabut',
  MENUNGGU: 'Menunggu',
  DISETUJUI: 'Disetujui',
  LENGKAP: 'Lengkap',
  AKTIF: 'Aktif',
  LULUS_GRADUASI: 'Lulus graduasi',
  NON_AKTIF: 'Nonaktif',
  BERJALAN: 'Berjalan',
  pending: 'Menunggu',
  draft: 'Draf',
  done: 'Selesai',
  info: 'Informasi',
}

export function statusLabel(label: string): string {
  const tetapan = STATUS_LABELS[label] ?? STATUS_LABELS[label.toUpperCase()]
  if (tetapan) return tetapan
  if (label.startsWith('Pending Review')) return 'Menunggu tinjauan'
  if (label.startsWith('Pending Approval')) return 'Menunggu persetujuan'
  if (label.startsWith('Evaluasi BERAT')) return 'Evaluasi berat'
  if (label.startsWith('Evaluasi SEDANG')) return 'Evaluasi sedang'
  if (label.startsWith('Evaluasi RINGAN')) return 'Evaluasi ringan'
  return label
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
      {statusLabel(label)}
    </Badge>
  )
}
