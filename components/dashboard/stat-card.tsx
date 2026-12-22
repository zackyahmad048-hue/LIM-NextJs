"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";
import { SparklineChart } from "@/components/data/sparkline-chart";
import { MOTION, enterTransition } from "@/components/motion/motion-tokens";

interface StatCardProps {
  title: string;
  value: number;
  trend?: number;
  trendData?: number[];
  trendColor?: string;
  icon?: LucideIcon;
  className?: string;
}

export function StatCard({
  title,
  value,
  trend,
  trendData,
  trendColor,
  icon: Icon,
  className,
}: StatCardProps) {
  return (
    <motion.div
      role="group"
      aria-label={`${title}: ${value}`}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition()}
      className={cn(
        "rounded-xl border border-border bg-card p-4 shadow-sm",
        className,
      )}
      data-slot="card"
    >
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        ) : null}
        <p className="min-h-10 text-sm font-medium leading-5 text-foreground">{title}</p>
      </div>
      <p className="mt-2 text-xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
      {trendData && trendData.length > 0 ? (
        <SparklineChart data={trendData} color={trendColor} className="mt-2" />
      ) : trend !== undefined ? (
        <p className="mt-1 text-sm text-muted-foreground">
          {trend > 0 ? `+${trend}%` : `${trend}%`}
        </p>
      ) : null}
    </motion.div>
  );
}
