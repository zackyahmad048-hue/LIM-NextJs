// app/dashboard/loading.tsx
import { Skeleton } from "@/components/ui/skeleton";

// Skeleton ringkasan tampil selama /dashboard menyiapkan KPI dan daftar modul.
export default function DashboardLoading() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="space-y-8"
    >
      <span className="sr-only">Memuat ringkasan dashboard…</span>
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-72" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-5 w-40 rounded-full" />
        <Skeleton className="h-5 w-32 rounded-full" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="h-28" />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-24" />
        ))}
      </div>
    </div>
  );
}
