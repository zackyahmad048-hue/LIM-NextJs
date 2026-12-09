"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  MapPinned,
  Users,
} from "lucide-react";
import type { ModuleKpiResult } from "@/modules/shared/domain/kpi.types";
import type { TaskRow } from "@/modules/shared/domain/task-queue.types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface OwnerDashboardOverviewProps {
  email: string;
  gregorian: string;
  hijriLabel: string;
  refreshedAt: string;
  kpis: ModuleKpiResult[];
  taskQueue?: TaskRow[];
}

const programCards = [
  {
    module: "wajibKhidmah",
    title: "Peserta Wajib Khidmah",
    period: "2027–2028",
    href: "/dashboard/wajib-khidmah/penugasan",
    icon: BookOpenCheck,
    accent: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    module: "safari",
    title: "Delegasi Safari Ramadan",
    period: "1448 H",
    href: "/dashboard/safari/titik",
    icon: MapPinned,
    accent: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  {
    module: "pesantrenRamadan",
    title: "Pengajar Pesantren Ramadan",
    period: "1448 H",
    href: "/dashboard/pesantren/sekolah-mitra",
    icon: GraduationCap,
    accent: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
] as const;

const taskModuleLabels: Record<TaskRow["module"], string> = {
  letters: "Persuratan",
  "wajib-khidmah": "Wajib Khidmah",
  "dakwah-digital": "Dakwah Digital",
  safari: "Safari Ramadan",
};

export function OwnerDashboardOverview({
  email,
  gregorian,
  hijriLabel,
  refreshedAt,
  kpis,
  taskQueue,
}: OwnerDashboardOverviewProps) {
  const distribution = kpis
    .find((item) => item.module === "daerahBinaan")
    ?.items.flatMap((item) => item.distributionData ?? []) ?? [];
  const maxDistribution = Math.max(1, ...distribution.map((item) => item.value));
  const tasks = taskQueue ?? [];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-background/85 p-5 shadow-sm backdrop-blur md:flex-row md:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            KONSOL PUSAT · OWNER
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">{email}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-muted-foreground">
            <CalendarDays className="size-4" />
            {gregorian}
          </span>
          {hijriLabel ? (
            <span className="rounded-lg border bg-card px-3 py-2 text-muted-foreground">
              {hijriLabel}
            </span>
          ) : null}
        </div>
      </header>

      <section aria-label="Ringkasan program" className="grid gap-4 md:grid-cols-3">
        {programCards.map((card) => {
          const Icon = card.icon;
          const kpi = kpis.find((item) => item.module === card.module);
          const metric = kpi?.items[0];

          return (
            <Link key={card.module} href={card.href} className="group block">
              <Card className="h-full border-white/15 bg-background/90 transition duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="space-y-1">
                    <CardDescription>{card.period}</CardDescription>
                    <CardTitle className="max-w-[15rem] text-sm leading-5">{card.title}</CardTitle>
                  </div>
                  <span className={`rounded-xl p-3 ${card.accent}`}>
                    <Icon className="size-5" />
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-3xl font-semibold tracking-tight tabular-nums">
                        {metric ? metric.value.toLocaleString("id-ID") : "—"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {metric?.label ?? "Data belum tersedia"}
                      </p>
                    </div>
                    <span className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">
                      Buka <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>

      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="min-h-[410px] border-white/15 bg-background/90">
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MapPinned className="size-5 text-primary" />
                Sebaran Wilayah
              </CardTitle>
              <CardDescription className="mt-1">
                Ringkasan distribusi daerah binaan
              </CardDescription>
            </div>
            <Link
              href="/dashboard/daerah-binaan"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              Detail wilayah <ArrowUpRight className="size-3.5" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="relative flex min-h-[285px] flex-col justify-center overflow-hidden rounded-xl border bg-muted/30 p-5">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.22]">
                <svg viewBox="0 0 760 300" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                  <g fill="currentColor" className="text-primary">
                    <path d="M65 105l24-17 32 6 18 19-14 14-37-2-24-20zm96 19l31-15 37 8 19 20-15 17-45-4-27-26zm108 31l26-18 34 5 18 18-16 16-37-3-25-18zm93-43l24-13 30 9 10 18-19 13-34-6-11-21zm96 67l31-19 44 8 21 23-18 18-47-4-31-26zm119-82l22-13 27 9 9 17-17 14-29-5-12-22z" />
                    <path d="M178 206l19-9 17 8-5 13-21 5-10-17zm160 32l18-8 18 7-7 13-20 2-9-14z" />
                  </g>
                  <g fill="none" stroke="currentColor" strokeDasharray="3 7" className="text-primary/50">
                    <path d="M35 45h690M35 150h690M35 255h690" />
                  </g>
                </svg>
              </div>
              {distribution.length > 0 ? (
                <div className="relative z-10 mx-auto w-full max-w-xl space-y-4 rounded-xl border bg-card/90 p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">Distribusi per wilayah</p>
                    <span className="text-xs text-muted-foreground">{distribution.length} kategori</span>
                  </div>
                  {distribution.slice(0, 7).map((item) => (
                    <div key={item.name} className="space-y-1.5">
                      <div className="flex justify-between gap-3 text-xs">
                        <span className="truncate text-muted-foreground">{item.name}</span>
                        <span className="font-semibold tabular-nums">{item.value.toLocaleString("id-ID")}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${(item.value / maxDistribution) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="relative z-10 mx-auto max-w-sm rounded-xl border bg-card/95 p-5 text-center shadow-sm">
                  <MapPinned className="mx-auto size-8 text-primary/70" />
                  <p className="mt-3 text-sm font-semibold">Data sebaran wilayah belum tersedia</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Visualisasi akan terisi setelah data distribusi daerah binaan tersedia.
                  </p>
                </div>
              )}
              <span className="absolute bottom-3 right-4 text-[10px] text-muted-foreground">
                Sumber: data Daerah Binaan
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/15 bg-background/90">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="size-5 text-primary" />
              Perlu Ditindaklanjuti
            </CardTitle>
            <CardDescription>
              {tasks.length} pekerjaan membutuhkan perhatian
            </CardDescription>
          </CardHeader>
          <CardContent>
            {tasks.length > 0 ? (
              <ol className="space-y-1">
                {tasks.slice(0, 6).map((task, index) => (
                  <li key={task.id}>
                    <Link
                      href={task.link}
                      className="group flex gap-3 rounded-lg px-2 py-3 transition hover:bg-muted/70"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium leading-5 group-hover:text-primary">
                          {task.summary}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {taskModuleLabels[task.module]} · {task.status}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="rounded-xl border border-dashed p-6 text-center">
                <CheckCircle2 className="mx-auto size-7 text-emerald-600" />
                <p className="mt-2 text-sm font-medium">Tidak ada tindak lanjut</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Antrean pekerjaan saat ini kosong.
                </p>
              </div>
            )}
            {tasks.length > 6 ? (
              <p className="mt-3 border-t pt-3 text-center text-xs text-muted-foreground">
                Menampilkan 6 dari {tasks.length} pekerjaan
              </p>
            ) : null}
          </CardContent>
        </Card>
      </section>

      <footer className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2"><Users className="size-3.5" /> LIM Digital Platform</span>
        <span>Diperbarui pukul {refreshedAt} WIB</span>
      </footer>
    </div>
  );
}
