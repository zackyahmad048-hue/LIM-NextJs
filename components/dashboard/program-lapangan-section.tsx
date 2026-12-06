// components/dashboard/program-lapangan-section.tsx
"use client";

import { ModuleCard } from "@/components/dashboard/module-card";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpenCheck,
  GraduationCap,
  Map,
  MapPinned,
  type LucideIcon,
} from "lucide-react";
import { canAccessModule } from "@/modules/authentication/domain/permissions";
import type { Role } from "@/generated/client";
import type { ModuleKpiResult } from "@/modules/shared/domain/kpi.types";

const ease = [0.22, 1, 0.36, 1] as const;

const programLapanganCards: {
  module: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  kpiModule: string;
  getKpiValue: (kpi: ModuleKpiResult) => number | null;
}[] = [
  {
    module: "wajib-khidmah",
    title: "Wajib Khidmah",
    description: "Penugasan & laporan guru bantu",
    href: "/dashboard/wajib-khidmah/penugasan",
    icon: BookOpenCheck,
    kpiModule: "wajibKhidmah",
    getKpiValue: (kpi) => {
      const total = kpi.items.find((i) => i.id === "laporan")?.value;
      return total !== undefined ? total : null;
    },
  },
  {
    module: "safari",
    title: "Safari Ramadan",
    description: "Titik, delegasi & jurnal harian",
    href: "/dashboard/safari/titik",
    icon: MapPinned,
    kpiModule: "safari",
    getKpiValue: (kpi) => {
      const total = kpi.items.find((i) => i.id === "delegasi")?.value;
      return total !== undefined ? total : null;
    },
  },
  {
    module: "pesantren-ramadan",
    title: "Pesantren Ramadan",
    description: "Sekolah mitra & laporan pengajar",
    href: "/dashboard/pesantren/sekolah-mitra",
    icon: GraduationCap,
    kpiModule: "pesantrenRamadan",
    getKpiValue: (kpi) => {
      const total = kpi.items.find((i) => i.id === "sekolah")?.value;
      return total !== undefined ? total : null;
    },
  },
  {
    module: "daerah-binaan",
    title: "Daerah Binaan",
    description: "Laporan wilayah binaan bulanan",
    href: "/dashboard/daerah-binaan",
    icon: Map,
    kpiModule: "daerahBinaan",
    getKpiValue: (kpi) => {
      const total = kpi.items.find((i) => i.id === "daerah")?.value;
      return total !== undefined ? total : null;
    },
  },
];

interface ProgramLapanganCard {
  key: string;
  title: string;
  description: string;
  href: string;
  kpiValue?: number | null;
}

interface ProgramLapanganSectionProps {
  role: Role | undefined;
  kpis: ModuleKpiResult[];
}

export function ProgramLapanganSection({
  role,
  kpis,
}: ProgramLapanganSectionProps) {
  const reduceMotion = useReducedMotion();
  const t = (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay };

  const cards: ProgramLapanganCard[] = programLapanganCards
    .filter((card) => role && canAccessModule(role, card.module))
    .map((card) => {
      const kpiItem = kpis.find((kpi) => kpi.module === card.kpiModule);
      const kpiValue = kpiItem ? card.getKpiValue(kpiItem) : null;
      return {
        key: card.module,
        title: card.title,
        description: card.description,
        href: card.href,
        kpiValue,
      };
    });

  if (cards.length === 0) {
    return null;
  }

  return (
    <section aria-label="Program lapangan" className="space-y-6">
      <motion.h2
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.05)}
        className="text-lg font-semibold text-foreground"
      >
        Program lapangan
      </motion.h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.06 + index * 0.03)}
          >
            <ModuleCard
              title={card.title}
              description={card.kpiValue !== null ? `${card.kpiValue} entri` : card.description}
              href={card.href}
              index={index}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}