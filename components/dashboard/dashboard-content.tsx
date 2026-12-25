// components/dashboard/dashboard-content.tsx
"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ModuleCard } from "@/components/dashboard/module-card";
import { KPISection } from "@/components/dashboard/kpi-section";
import { StatCard } from "@/components/dashboard/stat-card";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { TaskQueuePanel } from "@/components/dashboard/task-queue-panel";
import { LetterFlowCard, PrayerScheduleCard } from "@/components/dashboard/letter-flow-schedule-card";
import { StatusDistributionChart } from "@/components/data/status-distribution-chart";
import {
  MODULE_KPI_TITLES,
  type ModuleKpiKey,
  type ModuleKpiResult,
} from "@/modules/shared/domain/kpi.types";
import type { Role } from "@/generated/client";
import type { TaskRow } from "@/modules/shared/domain/task-queue.types";
import {
  BookOpenCheck,
  Compass,
  FileText,
  GraduationCap,
  Map,
  MapPinned,
  Megaphone,
  Newspaper,
  type LucideIcon,
} from "lucide-react";
import { useMotionTransition } from "@/components/motion/create-motion-transition";

interface DashboardModule {
  title: string;
  description: string;
  href: string;
}

interface DashboardContentProps {
  role?: Role;
  modules: DashboardModule[];
  kpis: ModuleKpiResult[];
  kpiError?: string | null;
  gregorian: string;
  hijriLabel: string;
  refreshedAt: string;
  taskQueue?: TaskRow[];
  letterFlow?: {
    days: { diketik: number; review: number; approved: number; terkirim: number }[];
    totals: { diketik: number; review: number; approved: number; terkirim: number };
  };
  prayerSchedule?: {
    times: { subuh: string; terbit: string; dzuhur: string; ashar: string; maghrib: string; isya: string } | null;
    location: string | null;
    showCard: boolean;
  };
}

// Ikon per modul KPI, sejajar dengan peta ikon sidebar-nav.tsx.
const kpiIcons: Record<ModuleKpiKey, LucideIcon> = {
  persuratan: FileText,
  wajibKhidmah: BookOpenCheck,
  safari: MapPinned,
  pesantrenRamadan: GraduationCap,
  falak: Compass,
  cms: Newspaper,
  dakwahDigital: Megaphone,
  daerahBinaan: Map,
};

function buildSummaryChart(module: ModuleKpiKey, items: ModuleKpiResult['items']) {
  // Build distribution data from items that look like status breakdowns
  const statusItems = items.filter(item => 
    ['DIKETIK', 'REVIEW', 'APPROVED', 'SENT', 'ARCHIVED',
     'DRAFT', 'PUBLISHED', 'PENDING_REVIEW',
     'DIAJUKAN', 'DIAKTIFKAN', 'DIPERPANJANG', 'SELESAI', 'DICABUT',
     'MENUNGGU', 'DISETUJUI', 'LENGKAP',
     'AKTIF', 'LULUS_GRADUASI', 'NON_AKTIF',
     'BERJALAN'].includes(item.label.toUpperCase())
  );
  
  if (statusItems.length === 0) return null;
  
  // Satu warna per makna status (D4): biru=draf, kuning=tinjauan, hijau=setuju, teal=selesai/kirim, ungu=arsip/nonaktif.
  const colors: Record<string, string> = {
    DIKETIK: 'var(--chart-1)',
    DRAFT: 'var(--chart-1)',
    DIAJUKAN: 'var(--chart-1)',
    REVIEW: 'var(--chart-2)',
    PENDING_REVIEW: 'var(--chart-2)',
    BERJALAN: 'var(--chart-2)',
    MENUNGGU: 'var(--chart-2)',
    APPROVED: 'var(--chart-3)',
    DISETUJUI: 'var(--chart-3)',
    DIAKTIFKAN: 'var(--chart-3)',
    DIPERPANJANG: 'var(--chart-3)',
    LENGKAP: 'var(--chart-3)',
    AKTIF: 'var(--chart-3)',
    SENT: 'var(--chart-4)',
    PUBLISHED: 'var(--chart-4)',
    SELESAI: 'var(--chart-4)',
    LULUS_GRADUASI: 'var(--chart-4)',
    ARCHIVED: 'var(--chart-5)',
    DICABUT: 'var(--chart-5)',
    NON_AKTIF: 'var(--chart-5)',
  };
  
  const distributionData = statusItems.map(item => ({
    name: item.label,
    value: item.value,
    color: colors[item.label.toUpperCase()] || `var(--chart-${(statusItems.indexOf(item) % 5) + 1})`,
  }));
  
  return (
    <StatusDistributionChart
      data={distributionData}
      showLegend={true}
      innerRadius={40}
      outerRadius={60}
    />
  );
}

export function DashboardContent({
  role,
  modules,
  kpis,
  kpiError,
  gregorian,
  hijriLabel,
  refreshedAt,
  taskQueue,
  letterFlow,
  prayerSchedule,
}: DashboardContentProps) {
  const t = useMotionTransition();
  const router = useRouter();

  return (
    <div className="space-y-8">
      <DashboardHeader role={role} gregorian={gregorian} hijriLabel={hijriLabel} />

      <p className="text-sm text-muted-foreground">Diperbarui pukul {refreshedAt} WIB</p>

      {taskQueue && <TaskQueuePanel rows={taskQueue} />}

      <section aria-label="Indikator kinerja" className="space-y-6">
        {kpiError ? (
          <motion.div
            role="alert"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={t(0.05)}
            className="flex flex-col items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
          >
            <p>Indikator kinerja tidak dapat dimuat.</p>
            <Button variant="secondary" size="sm" onClick={() => router.refresh()}>
              Coba lagi
            </Button>
          </motion.div>
        ) : kpis.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.05)}
            className="rounded-xl border border-border bg-card px-4 py-6 text-center text-muted-foreground"
          >
            Indikator kinerja tidak tersedia
          </motion.div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.slice(0, 4).flatMap((kpi) => {
                const item = kpi.items[0];
                if (!item) return [];
                return [
                  <StatCard
                    key={kpi.module}
                    context={MODULE_KPI_TITLES[kpi.module]}
                    title={item.label}
                    value={item.value}
                    icon={kpiIcons[kpi.module]}
                  />,
                ];
              })}
            </div>
            <details className="rounded-lg border border-border bg-card/40 px-4 py-3 text-sm">
              <summary className="cursor-pointer font-medium text-foreground">
                Detail per modul
              </summary>
              <div className="mt-4 space-y-6">
                {kpis.map((kpi) => (
                  <KPISection
                    key={kpi.module}
                    title={MODULE_KPI_TITLES[kpi.module]}
                    kpi={kpi.items}
                    icon={kpiIcons[kpi.module]}
                    summaryChart={buildSummaryChart(kpi.module, kpi.items)}
                  />
                ))}
              </div>
            </details>
          </>
        )}
      </section>

      {/* Right column cards: Letter Flow and Prayer Schedule */}
      <section aria-label="Ringkasan tambahan" className="grid gap-4 md:grid-cols-2">
        <LetterFlowCard data={letterFlow ?? { days: [], totals: { diketik: 0, review: 0, approved: 0, terkirim: 0 } }} />
        <PrayerScheduleCard data={prayerSchedule ?? { times: null, location: null, showCard: false }} />
      </section>

      <section>
        <motion.h2
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.05)}
          className="mb-4 text-lg font-semibold text-foreground"
        >
          Modul
        </motion.h2>
        {modules.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={t(0.1)}
            className="rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground"
          >
            Belum ada modul yang tersedia untuk role Anda.
          </motion.p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((card, index) => (
              <ModuleCard
                key={card.href}
                title={card.title}
                description={card.description}
                href={card.href}
                index={index}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
