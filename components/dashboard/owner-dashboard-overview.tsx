"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MapPinned,
} from "lucide-react";
import { cn } from "cn";
import type { ModuleKpiResult } from "@/modules/shared/domain/kpi.types";
import type { TaskRow } from "@/modules/shared/domain/task-queue.types";
import type { OwnerDashboardExtras } from "@/modules/shared/application/get-owner-dashboard-extras";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/reui/badge";
import { taskStatusVariant } from "./task-queue-panel";
import type { StatusBadgeVariant } from "@/components/data/status-badge";

interface OwnerDashboardOverviewProps {
  name: string;
  email: string;
  gregorian: string;
  hijriLabel: string;
  refreshedAt: string;
  kpis: ModuleKpiResult[];
  taskQueue?: TaskRow[];
  extras: OwnerDashboardExtras;
}

const taskModuleLabels: Record<TaskRow["module"], string> = {
  letters: "Persuratan",
  "wajib-khidmah": "Wajib Khidmah",
  "dakwah-digital": "Dakwah Digital",
  safari: "Safari Ramadan",
};

// KPI menyimpang (ADR-017): hanya nilai 0, tanpa target/musim baru.
export function kpiMenyimpangVariant(value: number): "warning-light" | "primary-light" {
  return value === 0 ? "warning-light" : "primary-light";
}

// Stagger entrance: 50ms/item, delay dibatasi 250ms agar animasi 250ms selalu <= 500ms total.
export function staggerDelayMs(index: number): number {
  return Math.min(Math.max(index, 0) * 50, 250);
}

const reuiStatusVariant: Record<StatusBadgeVariant, "info-light" | "success-light" | "warning-light" | "destructive-light" | "secondary"> = {
  info: "info-light",
  success: "success-light",
  warning: "warning-light",
  danger: "destructive-light",
  neutral: "secondary",
  muted: "secondary",
};

function initialsOf(value: string) {
  const parts = value.replace(/@.*/, "").split(/[\s._-]+/).filter(Boolean);
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "");
  return letters.join("") || "U";
}

function kpiValue(kpis: ModuleKpiResult[], module: ModuleKpiResult["module"], itemId?: string) {
  const kpi = kpis.find((item) => item.module === module);
  const item = itemId ? kpi?.items.find((entry) => entry.id === itemId) : kpi?.items[0];
  return item?.value ?? 0;
}

const MAP_BLOBS =
  "M56 128l30-22 41 7 22 24-18 18-47-2-28-25zm118 24l38-18 46 9 23 25-19 21-55-5-33-32zm132 38l32-22 42 6 22 23-20 20-46-4-30-23zm114-53l29-16 37 11 12 22-23 16-42-7-13-26zm118 82l38-24 54 10 26 28-22 22-58-5-38-31zm146-100l27-16 33 11 11 21-21 17-35-6-15-27z";
const MAP_ISLETS = "M218 252l23-11 21 10-6 16-26 6-12-21zm196 39l22-10 22 9-8 16-25 2-11-17z";

export function OwnerDashboardOverview({
  name,
  email,
  gregorian,
  hijriLabel,
  refreshedAt,
  kpis,
  taskQueue,
  extras,
}: OwnerDashboardOverviewProps) {
  const tasks = taskQueue ?? [];
  const slots: (TaskRow | null)[] = Array.from({ length: 6 }, (_, index) => tasks[index] ?? null);

  const programs = [
    {
      kicker: "Wajib Khidmah",
      title: "Peserta",
      period: extras.kepengurusan.periodeTahun ?? "Belum diatur",
      meta: null,
      value: extras.pesertaWajibKhidmah,
      href: "/dashboard/wajib-khidmah/penugasan",
      dot: "bg-emerald-500",
    },
    {
      kicker: "Safari Ramadan",
      title: "Delegasi",
      period: "Ramadan 1448 H",
      meta: null,
      value: kpiValue(kpis, "safari", "delegasi"),
      href: "/dashboard/safari",
      dot: "bg-amber-500",
    },
    {
      kicker: "Pesantren Ramadan",
      title: "Pengajar",
      period: "1448 H",
      meta: null,
      value: extras.pengajarPesantren,
      href: "/dashboard/pesantren/sekolah-mitra",
      dot: "bg-sky-500",
    },
    {
      kicker: "Kepengurusan",
      title: "Akun organisasi",
      period: extras.kepengurusan.periodeAktif ?? "Belum ada periode aktif",
      meta: `${extras.kepengurusan.unit} unit`,
      value: extras.kepengurusan.akunOrganisasi,
      href: "/dashboard/unit",
      dot: "bg-violet-500",
    },
  ];

  const legend = [
    { label: "Wajib Khidmah", value: extras.pesertaWajibKhidmah, dot: "bg-emerald-500" },
    { label: "Safari Ramadan", value: kpiValue(kpis, "safari", "delegasi"), dot: "bg-amber-500" },
    { label: "Pesantren Ramadan", value: extras.pengajarPesantren, dot: "bg-sky-500" },
    { label: "Daerah Binaan", value: kpiValue(kpis, "daerahBinaan", "daerah"), dot: "bg-rose-500" },
  ];
  const totalLegend = legend.reduce((total, item) => total + item.value, 0);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="primary-light" size="sm" className="mb-2 uppercase tracking-[0.14em]">
            <span className="size-1.5 rounded-full bg-current" />
            Konsol Pusat
          </Badge>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <p className="mt-1 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <CalendarDays className="size-3.5" />
            {gregorian}
            {hijriLabel ? <span aria-hidden="true">·</span> : null}
            {hijriLabel ? <span>{hijriLabel}</span> : null}
          </p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{name}</p>
            <p className="truncate text-sm text-muted-foreground">{email}</p>
            <Badge variant="primary-outline" size="sm" className="mt-1 uppercase tracking-[0.12em]">
              Owner
            </Badge>
          </div>
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary ring-1 ring-primary/30"
          >
            {initialsOf(name || email)}
          </span>
        </div>
      </header>

      <section aria-label="Ringkasan program" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((program, index) => (
          <Link
            key={program.kicker}
            href={program.href}
            style={{ animationDelay: `${staggerDelayMs(index)}ms` }}
            className="animate-owner-enter group block rounded-4xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full gap-0 shadow-sm transition-[border-color,box-shadow] duration-200 group-hover:border-primary/40 group-hover:shadow-md">
              <CardHeader className="gap-1.5">
                <div className="flex items-center gap-2">
                  <span className={cn("size-1.5 rounded-full", program.dot)} />
                  <CardDescription className="text-sm font-semibold uppercase tracking-[0.16em]">
                    {program.kicker}
                  </CardDescription>
                </div>
                <CardTitle className="text-sm">{program.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{program.period}</p>
                {program.meta ? (
                  <p className="text-sm text-muted-foreground/80">{program.meta}</p>
                ) : null}
              </CardHeader>
              <CardContent className="mt-auto flex items-end justify-between gap-3 pt-4">
                <span className="text-4xl font-semibold tracking-tight tabular-nums text-foreground">
                  {program.value.toLocaleString("id-ID")}
                </span>
                <span className="mb-1 hidden items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 xl:inline-flex">
                  Buka <ArrowUpRight className="size-3.5" />
                </span>
              </CardContent>
              <CardContent className="pt-2">
                <Badge variant={kpiMenyimpangVariant(program.value)} size="sm">
                  {program.value === 0 ? "Belum ada data" : "Terisi"}
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      <section className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card
          style={{ animationDelay: `${staggerDelayMs(4)}ms` }}
          className="animate-owner-enter min-h-115 shadow-sm"
        >
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MapPinned className="size-5 text-primary" />
                Sebaran
              </CardTitle>
              <CardDescription className="mt-1">
                Persebaran peserta program di wilayah binaan
              </CardDescription>
            </div>
            <Link
              href="/dashboard/daerah-binaan"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Detail wilayah <ArrowUpRight className="size-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="relative h-80 overflow-hidden rounded-2xl border bg-muted/30 sm:h-95">
              <svg
                aria-hidden="true"
                viewBox="0 0 760 320"
                className="h-full w-full text-primary"
                preserveAspectRatio="xMidYMid meet"
              >
                <g fill="none" stroke="currentColor" strokeDasharray="3 8" strokeWidth="1" className="opacity-30">
                  <path d="M32 64h696M32 160h696M32 256h696" />
                </g>
                <g fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5">
                  <path d={MAP_BLOBS} />
                  <path d={MAP_ISLETS} />
                </g>
              </svg>

              {totalLegend === 0 ? (
                <Badge variant="warning-light" size="sm" className="absolute right-4 top-4">
                  Belum ada data wilayah
                </Badge>
              ) : null}

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-5 gap-y-2 border-t bg-card/95 px-4 py-3 text-sm backdrop-blur">
                {legend.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", item.dot)} />
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-semibold tabular-nums text-foreground">
                      {item.value.toLocaleString("id-ID")}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card style={{ animationDelay: `${staggerDelayMs(5)}ms` }} className="animate-owner-enter shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="size-5 text-primary" />
              Perlu Tindakan
            </CardTitle>
            <CardDescription>{tasks.length} pekerjaan membutuhkan perhatian</CardDescription>
          </CardHeader>
          <CardContent>
            <ol>
              {slots.map((task, index) => (
                <li
                  key={task?.id ?? `slot-${index}`}
                  className="flex items-center gap-3 border-b border-border/60 py-3 last:border-0"
                >
                  {/* Pengecualian UI-MOBILE-STANDAR: badge angka urutan langkah (kecil, bukan teks baca). */}
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold",
                      task ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {index + 1}
                  </span>
                  {task ? (
                    <Link href={task.link} className="group flex min-w-0 flex-1 items-center gap-2">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium leading-5 group-hover:text-primary">
                          {task.summary}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          {taskModuleLabels[task.module]}
                          <Badge variant={reuiStatusVariant[taskStatusVariant(task.status)]} size="sm">
                            {task.status}
                          </Badge>
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    </Link>
                  ) : (
                    <span className="h-px flex-1 bg-border/70" />
                  )}
                </li>
              ))}
            </ol>
            {tasks.length === 0 ? (
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-600" />
                Tidak ada tindak lanjut saat ini
              </p>
            ) : tasks.length > 6 ? (
              <p className="mt-3 border-t pt-3 text-center text-sm text-muted-foreground">
                Menampilkan 6 dari {tasks.length} pekerjaan
              </p>
            ) : null}
          </CardContent>
        </Card>
      </section>

      <footer className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>LIM Digital Platform</span>
        <span>Diperbarui pukul {refreshedAt} WIB</span>
      </footer>
    </div>
  );
}
