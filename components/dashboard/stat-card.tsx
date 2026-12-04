// components/dashboard/stat-card.tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";
import { SparklineChart } from "@/components/data/sparkline-chart";

interface StatCardProps {
  title: string;
  value: number;
  trend?: number;
  trendData?: number[];
  trendColor?: string;
  icon?: LucideIcon;
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function StatCard({
  title,
  value,
  trend,
  trendData,
  trendColor,
  icon: Icon,
  className,
}: StatCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      role="group"
      aria-label={`${title}: ${value}`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion ? { duration: 0.01 } : { duration: 0.4, ease, delay: 0.05 }
      }
      className={cn(
        "rounded-2xl border border-white/45 bg-card/45 p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.35),0_8px_24px_-16px_oklch(0.147_0.004_49.3/0.2)] backdrop-blur-[12px] dark:border-white/10 dark:bg-card/35",
        className,
      )}
      data-slot="card"
    >
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        ) : null}
        <p className="text-xs font-medium text-muted-foreground">{title}</p>
      </div>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
      {trendData && trendData.length > 0 ? (
        <SparklineChart data={trendData} color={trendColor} className="mt-2" />
      ) : trend !== undefined ? (
        <p className="mt-1 text-xs text-muted-foreground">
          {trend > 0 ? `+${trend}%` : `${trend}%`}
        </p>
      ) : null}
    </motion.div>
  );
}
