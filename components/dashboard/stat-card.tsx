"use client";

import Link from "next/link";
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
  /** Konteks kecil di atas judul (mis. nama modul sumber angka). */
  context?: string;
  /** Bila diisi, kartu menjadi tautan ke rute tersebut (menggantikan onClick+router.push). */
  href?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  trend,
  trendData,
  trendColor,
  icon: Icon,
  context,
  href,
  className,
}: StatCardProps) {
  const isi = (
    <>
      {context ? (
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {context}
        </p>
      ) : null}
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon className="h-4 w-4 text-primary-text" aria-hidden="true" />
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
    </>
  );

  return (
    <motion.div
      role="group"
      aria-label={`${title}: ${value}`}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition()}
      className={cn(
        "rounded-xl border border-border bg-card p-4 shadow-sm",
        href && "transition-colors duration-200 hover:border-primary/40",
        className,
      )}
      data-slot="card"
    >
      {href ? (
        <Link
          href={href}
          className="flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isi}
        </Link>
      ) : (
        isi
      )}
    </motion.div>
  );
}
