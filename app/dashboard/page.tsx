// app/dashboard/page.tsx
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { getSession, runWithSessionTenant } from "@/lib/auth";
import { canAccessModule } from "@/modules/authentication/domain/permissions";
import { getDashboardKPIAction } from "@/modules/shared/presentation/actions/get-dashboard-kpi.action";
import { getTaskQueueAction } from "@/modules/shared/presentation/actions/get-task-queue.action";
import { getLetterFlowData } from "@/modules/shared/application/get-letter-flow";
import { getPrayerScheduleData } from "@/modules/shared/application/get-prayer-schedule";
import { keHijri } from "@/modules/falak/application/kalender-tanggal";
import type { Role } from "@/generated/client";
import type { DashboardKpiResult, ModuleKpiResult } from "@/modules/shared/domain/kpi.types";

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
  });
  const hijri = keHijri(now);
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
    href: "/dashboard/safari/titik",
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

// Modul Program Lapangan: Wajib Khidmah, Safari Ramadan, Pesantren Ramadan, Daerah Binaan
const programLapanganModules = [
  "wajib-khidmah",
  "safari",
  "pesantren-ramadan",
  "daerah-binaan",
];

// Ambil KPI untuk modul program lapangan berdasarkan role
function getProgramLapanganKpis(
  role: Role | undefined,
  kpiData: DashboardKpiResult | undefined,
): ModuleKpiResult[] | undefined {
  if (!role || !kpiData) return undefined;

  const visibleModules = programLapanganModules.filter((module) =>
    canAccessModule(role, module),
  );

  if (visibleModules.length === 0) return undefined;

  return visibleModules
    .map((module) => {
      const key = kpiKeyByModule[module];
      return key && kpiData[key] ? kpiData[key] : undefined;
    })
    .filter((kpi): kpi is ModuleKpiResult => kpi !== undefined);
}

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
  ] = await runWithSessionTenant(session, async () => {
    return Promise.all([
      getDashboardKPIAction(),
      getTaskQueueAction(),
      getLetterFlowData(),
      getPrayerScheduleData(),
    ]);
  });

  const kpiData = kpiResult.success ? kpiResult.data : undefined;
  const kpis = kpiData
    ? visibleCards.flatMap((card): DashboardKpiResult[keyof DashboardKpiResult][] => {
        const key = kpiKeyByModule[card.module];
        return key && kpiData[key] ? [kpiData[key]] : [];
      })
    : [];

  const programLapanganKpis = getProgramLapanganKpis(role, kpiData);

  const { gregorian, hijriLabel } = getCurrentDateInfo();
  const taskQueue = taskQueueResult.success && taskQueueResult.data
    ? taskQueueResult.data.rows
    : undefined;

  return (
    <DashboardContent
      email={session.user.email ?? "-"}
      role={role}
      modules={visibleModules}
      kpis={kpis}
      kpiError={kpiResult.success ? null : kpiResult.error}
      gregorian={gregorian}
      hijriLabel={hijriLabel}
      taskQueue={taskQueue}
      programLapanganKpis={programLapanganKpis}
      letterFlow={letterFlowResult}
      prayerSchedule={prayerScheduleResult}
    />
  );
}