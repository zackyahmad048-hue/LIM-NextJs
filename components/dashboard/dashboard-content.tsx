// components/dashboard/dashboard-content.tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ModuleCard } from "@/components/dashboard/module-card";
import { KPISection } from "@/components/dashboard/kpi-section";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { TaskQueuePanel } from "@/components/dashboard/task-queue-panel";
import { LetterFlowCard, PrayerScheduleCard } from "@/components/dashboard/letter-flow-schedule-card";
import { ProgramLapanganSection } from "@/components/dashboard/program-lapangan-section";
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

interface DashboardModule {
  title: string;
  description: string;
  href: string;
}

interface DashboardContentProps {
  email: string;
  role?: Role;
  modules: DashboardModule[];
  kpis: ModuleKpiResult[];
  kpiError?: string | null;
  gregorian: string;
  hijriLabel: string;
  taskQueue?: TaskRow[];
  programLapanganKpis?: ModuleKpiResult[];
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

const ease = [0.22, 1, 0.36, 1] as const;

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
  
  const colors: Record<string, string> = {
    DIKETIK: 'var(--chart-1)',
    REVIEW: 'var(--chart-2)',
    APPROVED: 'var(--chart-3)',
    SENT: 'var(--chart-4)',
    ARCHIVED: 'var(--chart-5)',
    DRAFT: 'var(--chart-1)',
    PUBLISHED: 'var(--chart-2)',
    PENDING_REVIEW: 'var(--chart-3)',
    DIAJUKAN: 'var(--chart-1)',
    DIAKTIFKAN: 'var(--chart-2)',
    DIPERPANJANG: 'var(--chart-3)',
    SELESAI: 'var(--chart-4)',
    DICABUT: 'var(--destructive)',
    MENUNGGU: 'var(--warning)',
    DISETUJUI: 'var(--info)',
    LENGKAP: 'var(--success)',
    AKTIF: 'var(--success)',
    LULUS_GRADUASI: 'var(--chart-4)',
    NON_AKTIF: 'var(--muted-foreground)',
    BERJALAN: 'var(--chart-2)',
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
  email,
  role,
  modules,
  kpis,
  kpiError,
  gregorian,
  hijriLabel,
  taskQueue,
  programLapanganKpis,
  letterFlow,
  prayerSchedule,
}: DashboardContentProps) {
  const reduceMotion = useReducedMotion();
  const t = (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay };

  return (
    <div className="space-y-8">
      <DashboardHeader
        email={email}
        role={role}
        gregorian={gregorian}
        hijriLabel={hijriLabel}
      />

      <section aria-label="Indikator kinerja" className="space-y-6">
        {kpiError ? (
          <motion.div
            role="alert"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={t(0.05)}
            className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {kpiError}
          </motion.div>
        ) : kpis.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.05)}
            className="rounded-2xl border border-border bg-card px-4 py-6 text-center text-muted-foreground"
          >
            Indikator kinerja tidak tersedia
          </motion.div>
        ) : (
          kpis.map((kpi) => (
            <KPISection
              key={kpi.module}
              title={MODULE_KPI_TITLES[kpi.module]}
              kpi={kpi.items}
              icon={kpiIcons[kpi.module]}
              summaryChart={buildSummaryChart(kpi.module, kpi.items)}
            />
          ))
        )}
      </section>

      {role && !kpiError && (
        <ProgramLapanganSection role={role} kpis={programLapanganKpis ?? kpis} />
      )}

      {/* Right column cards: Letter Flow and Prayer Schedule */}
      <section aria-label="Ringkasan tambahan" className="grid gap-4 md:grid-cols-2">
        <LetterFlowCard data={letterFlow ?? { days: [], totals: { diketik: 0, review: 0, approved: 0, terkirim: 0 } }} />
        <PrayerScheduleCard data={prayerSchedule ?? { times: null, location: null, showCard: false }} />
      </section>

      <section>
        <motion.h2
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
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
            className="rounded-2xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground"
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

      {taskQueue && <TaskQueuePanel rows={taskQueue} />}
    </div>
  );
}
