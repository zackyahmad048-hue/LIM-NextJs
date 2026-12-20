import { AlertCircle } from 'lucide-react'

export function FormField({ label, name, children, errors, required }: { label: string; name: string; children: React.ReactNode; errors?: Record<string, string[]>; required?: boolean }) {
  const error = errors?.[name]?.[0]
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
        {/* Penanda wajib seragam di semua form (keputusan D11): bintang, bukan
            sufiks "(wajib)" yang membuat label jadi kalimat panjang. */}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="flex items-start gap-1.5 text-sm text-destructive">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
