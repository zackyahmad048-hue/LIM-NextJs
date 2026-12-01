// components/dashboard/kpi-section.tsx
"use client";

import type { LucideIcon } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import type { KpiItem } from "@/modules/shared/domain/kpi.types";

interface KPISectionProps {
  title: string;
  kpi: KpiItem[];
  icon?: LucideIcon;
}

export function KPISection({ title, kpi, icon: Icon }: KPISectionProps) {
  return (
    <section aria-label={`KPI ${title}`} className="space-y-4">
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        ) : null}
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpi.map((item) => (
          <StatCard
            key={item.id}
            title={item.label}
            value={item.value}
            icon={Icon}
          />
        ))}
      </div>
    </section>
  );
}
