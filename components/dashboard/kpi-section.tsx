// components/dashboard/kpi-section.tsx
"use client";

import type { LucideIcon } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { ChartCard } from "@/components/data/chart-card";
import type { KpiItem } from "@/modules/shared/domain/kpi.types";

interface KPISectionProps {
  title: string;
  kpi: KpiItem[];
  icon?: LucideIcon;
  summaryChart?: React.ReactNode;
}

export function KPISection({ title, kpi, icon: Icon, summaryChart }: KPISectionProps) {
  return (
    <section aria-label={`KPI ${title}`} className="space-y-4" data-slot="card">
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        ) : null}
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>
      {summaryChart ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_280px]">
          <div className="lg:col-span-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpi.map((item) => (
                <StatCard
                  key={item.id}
                  title={item.label}
                  value={item.value}
                  trend={item.trend}
                  trendData={item.trendData}
                  trendColor={item.trendColor}
                  icon={Icon}
                />
              ))}
            </div>
          </div>
          <ChartCard
            title="Distribusi Status"
            description={`Ringkasan visual ${title}`}
            index={kpi.length}
            className="lg:col-span-1"
          >
            {summaryChart}
          </ChartCard>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpi.map((item) => (
            <StatCard
              key={item.id}
              title={item.label}
              value={item.value}
              trend={item.trend}
              trendData={item.trendData}
              trendColor={item.trendColor}
              icon={Icon}
            />
          ))}
        </div>
      )}
      {!summaryChart && (
        <div className="hidden" />
      )}
    </section>
  );
}
