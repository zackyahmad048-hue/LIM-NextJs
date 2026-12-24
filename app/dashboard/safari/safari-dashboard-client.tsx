// app/dashboard/safari/safari-dashboard-client.tsx
"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusBadge, type StatusBadgeVariant } from "@/components/data/status-badge";
import { MOTION } from "@/components/motion/motion-tokens";
import {
  MapPinned,
  Users,
  Building2,
  FileText,
  CreditCard,
  FileCheck,
  MapPin,
  UserCheck,
  BookOpen,
  Users as UsersIcon,
  CheckCircle,
  Map,
  AlertCircle,
  Clock,
  BookOpenCheck,
  FileSearch,
  ClipboardList,
  LucideIcon,
} from "lucide-react";
import { useMotionTransition } from "@/components/motion/create-motion-transition";

interface SafariDashboardCard {
  title: string;
  value: number;
  icon: string;
  href: string;
  description?: string;
}

interface SafariDashboardQueueItem {
  id: string;
  title: string;
  status: string;
  link: string;
  metadata?: Record<string, string>;
}

interface SafariDashboardData {
  role: string;
  cards: SafariDashboardCard[];
  queue: SafariDashboardQueueItem[];
  summary?: {
    totalDelegasi: number;
    jurnalToday: number;
  };
}

interface SafariDashboardClientProps {
  data: SafariDashboardData;
}

const iconMap: Record<string, LucideIcon> = {
  MapPinned,
  Users,
  Building2,
  FileText,
  CreditCard,
  FileCheck,
  MapPin,
  UserCheck,
  BookOpen,
  UsersIcon,
  CheckCircle,
  Map,
  AlertCircle,
  Clock,
  BookOpenCheck,
  FileSearch,
  ClipboardList,
};

function DynamicIcon({ name }: { name: string }) {
  const Icon = iconMap[name];
  return Icon ? <Icon className="h-5 w-5 text-muted-foreground" /> : null;
}

function statusVariant(status: string): StatusBadgeVariant {
  const key = status.toLowerCase();
  if (key === "pending") return "warning";
  if (key === "draft") return "muted";
  if (key === "done") return "success";
  if (key === "info") return "info";
  return "neutral";
}

function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    ADMIN_BIDANG_SAFARI: "Admin Bidang Safari (Pusat)",
    PANITIA_SAFARI_DAERAH: "Panitia Safari Daerah",
    PC: "PC LIM",
    PW: "PW LIM",
    DELEGASI_SAFARI_DAERAH: "Delegasi Safari",
    OWNER: "Owner",
  };
  return labels[role] || role;
}

export function SafariDashboardClient({ data }: SafariDashboardClientProps) {
  const t = useMotionTransition();
  const router = useRouter();

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.1)}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Safari Ramadan</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Role: <span className="font-medium">{getRoleLabel(data.role)}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-sm">
            {data.summary?.totalDelegasi ?? 0} Delegasi
          </Badge>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.15)}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {data.summary && (
          <StatCard
            title="Total Delegasi"
            value={data.summary.totalDelegasi}
            icon={Users}
            href="/dashboard/safari/delegasi"
          />
        )}
      </motion.div>

      {/* Role-specific Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.2)}
      >
        <h2 className="mb-4 text-lg font-semibold">Kartu Cepat</h2>
        {data.cards.length === 0 ? (
          <Card className="border-border bg-muted/30">
            <CardContent className="py-6 text-center text-muted-foreground">
              Tidak ada kartu cepat untuk role ini.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.cards.map((card, index) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={t(Math.min(index, MOTION.maxStaggerItems - 1) * MOTION.staggerChildren)}
              >
                <Card className="h-full rounded-xl transition-colors duration-200 hover:border-primary/40 cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                      {card.icon && <DynamicIcon name={card.icon} />}
                    </div>
                    <div className="text-3xl font-bold text-foreground">{card.value}</div>
                    {card.description && (
                      <p className="text-sm text-muted-foreground mt-1">{card.description}</p>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => router.push(card.href)}
                    >
                      Lihat detail →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Task Queue */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={t(0.25)}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Antrean Tugas</h2>
          {data.queue.length > 0 && (
            <Badge variant="secondary">{data.queue.length} tugas</Badge>
          )}
        </div>
        {data.queue.length === 0 ? (
          <Card className="border-border bg-muted/30">
            <CardContent className="py-8 text-center text-muted-foreground">
              Tidak ada tugas pending saat ini.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {data.queue.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={t(Math.min(index, MOTION.maxStaggerItems - 1) * MOTION.staggerChildren)}
              >
                <Card className="rounded-xl">
                  <CardContent className="py-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          Status:{" "}
                          <StatusBadge label={item.status} variant={statusVariant(item.status)} />
                          {item.metadata?.count && (
                            <>
                              <span className="mx-1">·</span>
                              {item.metadata.count} item
                            </>
                          )}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(item.link)}
                      >
                        Buka
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Summary Section (if available) */}
      {data.summary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.3)}
        >
          <h2 className="mb-4 text-lg font-semibold">Ringkasan</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Jurnal Hari Ini"
              value={data.summary.jurnalToday}
              icon={Clock}
              href="/dashboard/safari/jurnal"
            />
            <StatCard
              title="Total Delegasi Aktif"
              value={data.summary.totalDelegasi}
              icon={UsersIcon}
              href="/dashboard/safari/delegasi"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
