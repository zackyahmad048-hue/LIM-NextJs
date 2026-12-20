import { cn } from '@/lib/utils'

// Bar aksi bawah form panjang di mobile: satu aksi utama, menempel di atas safe-area (§7.7).
export function StickyActionBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      data-slot="sticky-action-bar"
      className={cn(
        'sticky bottom-0 z-10 -mx-4 mt-6 border-t border-border bg-background px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:static md:mx-0 md:mt-4 md:border-0 md:bg-transparent md:p-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
