export function FormField({ label, name, children, errors, required }: { label: string; name: string; children: React.ReactNode; errors?: Record<string, string[]>; required?: boolean }) {
  const error = errors?.[name]?.[0]
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="text-sm">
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
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}