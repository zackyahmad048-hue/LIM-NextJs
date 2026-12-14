// app/dashboard/page.tsx
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { OwnerDashboardOverview } from "@/components/dashboard/owner-dashboard-overview";
import { getSession, runWithSessionTenant } from "@/lib/auth";
import { canAccessModule } from "@/modules/authentication/domain/permissions";
import { getDashboardKPIAction } from "@/modules/shared/presentation/actions/get-dashboard-kpi.action";
import { getTaskQueueAction } from "@/modules/shared/presentation/actions/get-task-queue.action";
import { getLetterFlowData } from "@/modules/shared/application/get-letter-flow";
import { getOwnerDashboardExtras } from "@/modules/shared/application/get-owner-dashboard-extras";
import { getPrayerScheduleData } from "@/modules/shared/application/get-prayer-schedule";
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
  const visibleCards = moduleCards.filter((item) => canAccessModule(role, item.module));
  const visibleModules = visibleCards.map(({ title, description, href }) => ({
    title,
    description,
    href,
  }));

  // Fetch data inside tenant context for unitId scoping
  // Note: taskQueue and badgeCounts actions already handle tenant context internally
  // but we call them here for clarity; the application services (letterFlow, prayerSchedule)
  // also need tenant context for proper unitId filtering
  const [
    kpiResult,
    taskQueueResult,
    letterFlowResult,
    prayerScheduleResult,
    ownerExtras,
  ] = await runWithSessionTenant(session, async () => {
    return Promise.all([
      getDashboardKPIAction(),
      getTaskQueueAction(),
      getLetterFlowData(),
      getPrayerScheduleData(),
      role === "OWNER" ? getOwnerDashboardExtras() : Promise.resolve(null),
    ]);
  });

  const kpiData = kpiResult.success ? kpiResult.data : undefined;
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
  const taskQueue = taskQueueResult.success && taskQueueResult.data
    ? taskQueueResult.data.rows
    : undefined;

  if (role === "OWNER" && ownerExtras) {
    return (
      <OwnerDashboardOverview
        name={session.user.name ?? session.user.email ?? "Owner"}
        email={session.user.email ?? "-"}
        gregorian={gregorian}
        hijriLabel={hijriLabel}
        refreshedAt={refreshedAt}
        kpis={kpis}
        taskQueue={taskQueue}
        extras={ownerExtras}
      />
    );
  }

  return (
    <DashboardContent
      email={session.user.email ?? "-"}
      role={role}
      modules={visibleModules}
      kpis={kpis}
      kpiError={kpiResult.success ? null : kpiResult.error}
      gregorian={gregorian}
      hijriLabel={hijriLabel}
      refreshedAt={refreshedAt}
      taskQueue={taskQueue}
      letterFlow={letterFlowResult}
      prayerSchedule={prayerScheduleResult}
    />
  );
}