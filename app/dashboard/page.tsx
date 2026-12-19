// app/dashboard/page.tsx
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { OwnerDashboardOverview } from "@/components/dashboard/owner-dashboard-overview";
import { BERANDA_PER_PERAN } from "@/components/dashboard/beranda-per-peran";
import { BerandaDelegasi } from "@/modules/safari/presentation/components/beranda-delegasi";
import { BerandaPanitia } from "@/modules/safari/presentation/components/beranda-panitia";
import { BerandaWilayah } from "@/modules/safari/presentation/components/beranda-wilayah";
import { BerandaAdminSafari } from "@/modules/safari/presentation/components/beranda-admin";
import { BerandaOwner } from "@/modules/safari/presentation/components/beranda-owner";
import { getModuleActionsForRole } from "@/modules/authorization/domain/matrix";
import { getSession } from "@/lib/auth";
import { isPanitiaManager } from "@/modules/authorization/domain/permissions";
import { canAccessModule } from "@/modules/authentication/domain/permissions";
import { getDashboardData } from "@/modules/shared/application/get-dashboard-data";
import { keHijri } from "@/modules/falak/application/kalender-tanggal";
import { toJakartaCalendarDate } from "@/modules/shared/domain/jakarta-date";
import type { Role } from "@/generated/client";
import type { DashboardKpiResult } from "@/modules/shared/domain/kpi.types";

// Membaca sesi tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false;

// Compute current date on server for immediate display
function getCurrentDateInfo() {
  const now = new Date();
  const gregorian = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
  // keHijri membaca komponen lokal (getFullYear/getMonth/getDate) — beri tanggal kalender WIB.
  const hijri = keHijri(toJakartaCalendarDate(now));
  const hijriLabel = hijri ? `${hijri.namaBulan} ${hijri.tahun} H` : "";
  return { gregorian, hijriLabel };
}

// Rute harus menunjuk halaman yang benar-benar ada (lihat components/layout/nav-config.ts).
const moduleCards = [
  {
    module: "persuratan",
    title: "Persuratan",
    description: "Administrasi & tata kelola surat",
    href: "/dashboard/letters",
  },
  {
    module: "wajib-khidmah",
    title: "Wajib Khidmah",
    description: "Penugasan & laporan guru bantu",
    href: "/dashboard/wajib-khidmah/penugasan",
  },
  {
    module: "safari",
    title: "Safari Ramadan",
    description: "Titik, delegasi & jurnal harian",
    href: "/dashboard/safari",
  },
  {
    module: "pesantren-ramadan",
    title: "Pesantren Ramadan",
    description: "Sekolah mitra & laporan pengajar",
    href: "/dashboard/pesantren/sekolah-mitra",
  },
  {
    module: "daerah-binaan",
    title: "Daerah Binaan",
    description: "Laporan wilayah binaan bulanan",
    href: "/dashboard/daerah-binaan",
  },
  {
    module: "cms",
    title: "CMS",
    description: "Artikel & konten portal",
    href: "/dashboard/cms/artikel",
  },
  {
    module: "dakwah-digital",
    title: "Dakwah Digital",
    description: "Webinar, podcast & konten dakwah",
    href: "/dashboard/dakwah/konten",
  },
  {
    module: "falak",
    title: "Digital Falak",
    description: "Jadwal shalat & awal bulan",
    href: "/dashboard/falak/konfigurasi",
  },
];

// Kunci modul canAccessModule (kebab-case) → kunci payload KPI (camelCase).
const kpiKeyByModule: Record<string, keyof DashboardKpiResult> = {
  persuratan: "persuratan",
  "wajib-khidmah": "wajibKhidmah",
  safari: "safari",
  "pesantren-ramadan": "pesantrenRamadan",
  falak: "falak",
  cms: "cms",
  "dakwah-digital": "dakwahDigital",
  "daerah-binaan": "daerahBinaan",
};

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    const { redirect } = await import('next/navigation');
    redirect('/login?callbackUrl=/dashboard');
    return null; // Never reached, but satisfies TypeScript
  }
  const role = session.user.role as Role;
  const berandaKey = BERANDA_PER_PERAN[role];

  // Beranda khusus per peran. Peran lain memakai beranda lama di bawah.
  // Tiap blok di dalam komponen beranda punya Suspense + batas error sendiri.
  if (berandaKey === 'delegasi' || berandaKey === 'panitia' || berandaKey === 'wilayah' || berandaKey === 'admin-safari') {
    const actor = {
      userId: session.user.id,
      role,
      isPanitiaManager: isPanitiaManager(role),
    };
    const { gregorian } = getCurrentDateInfo();
    // Pintasan tambah mengikuti matriks hak yang ada (tanpa aturan baru).
    const bolehTambah = getModuleActionsForRole(role, 'safari').includes('create');
    if (berandaKey === 'delegasi') return <BerandaDelegasi actor={actor} session={session} gregorian={gregorian} />;
    if (berandaKey === 'panitia') return <BerandaPanitia actor={actor} session={session} gregorian={gregorian} />;
    if (berandaKey === 'wilayah') return <BerandaWilayah actor={actor} session={session} gregorian={gregorian} />;
    return <BerandaAdminSafari actor={actor} session={session} gregorian={gregorian} bolehTambah={bolehTambah} />;
  }

  const visibleCards = moduleCards.filter((item) => canAccessModule(role, item.module));
  const visibleModules = visibleCards.map(({ title, description, href }) => ({
    title,
    description,
    href,
  }));

  const dashboard = await getDashboardData(session);
  const kpiData = dashboard.kpi ?? undefined;
  const kpis = kpiData
    ? visibleCards.flatMap((card): DashboardKpiResult[keyof DashboardKpiResult][] => {
        const key = kpiKeyByModule[card.module];
        return key && kpiData[key] ? [kpiData[key]] : [];
      })
    : [];

  const { gregorian, hijriLabel } = getCurrentDateInfo();
  const refreshedAt = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());
  const taskQueue = dashboard.taskQueue;

  if (role === "OWNER" && dashboard.ownerExtras) {
    return (
      <BerandaOwner
        actor={{ userId: session.user.id, role, isPanitiaManager: isPanitiaManager(role) }}
        session={session}
        gregorian={gregorian}
        extras={dashboard.ownerExtras}
        bolehTambah={getModuleActionsForRole(role, 'safari').includes('create')}
      >
        <OwnerDashboardOverview
          name={session.user.name ?? session.user.email ?? "Owner"}
          email={session.user.email ?? "-"}
          gregorian={gregorian}
          hijriLabel={hijriLabel}
          refreshedAt={refreshedAt}
          kpis={kpis}
          taskQueue={taskQueue}
          extras={dashboard.ownerExtras}
        />
      </BerandaOwner>
    );
  }

  return (
    <DashboardContent
      email={session.user.email ?? "-"}
      role={role}
      modules={visibleModules}
      kpis={kpis}
      kpiError={dashboard.kpiError}
      gregorian={gregorian}
      hijriLabel={hijriLabel}
      refreshedAt={refreshedAt}
      taskQueue={taskQueue}
      letterFlow={dashboard.letterFlow ?? undefined}
      prayerSchedule={dashboard.prayerSchedule ?? undefined}
    />
  );
}