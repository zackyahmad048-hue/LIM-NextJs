// app/dashboard/safari/safari-dashboard-client.tsx
"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
    totalTitikMukim: number;
    totalTitikDakwah: number;
    totalLaporan5: number;
    jurnalPendingApproval: number;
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

const statusStyles: Record<string, string> = {
  pending: "bg-warning/10 text-warning border-warning/20",
  draft: "bg-muted text-muted-foreground border-border",
  done: "bg-success/10 text-success border-success/20",
  info: "bg-info/10 text-info border-info/20",
};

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

function StatCard({ title, value, icon: Icon, href }: { title: string; value: number; icon: LucideIcon; href: string }) {
  const router = useRouter();
  return (
    <Card className="h-full transition-all hover:shadow-lg hover:border-primary/30 cursor-pointer" onClick={() => router.push(href)}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <span className="text-2xl font-bold">{value}</span>
        </div>
        <p className="mt-2 text-sm font-medium text-foreground">{title}</p>
      </CardContent>
    </Card>
  );
}

function StatCardSimple({ title, value, icon: Icon, href }: { title: string; value: number; icon: LucideIcon; href: string }) {
  const router = useRouter();
  return (
    <Card className="transition-all hover:shadow-md hover:border-primary/30 cursor-pointer" onClick={() => router.push(href)}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <span className="text-2xl font-bold">{value}</span>
        </div>
        <p className="mt-2 text-sm font-medium text-foreground">{title}</p>
      </CardContent>
    </Card>
  );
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
          <Badge variant="secondary" className="text-xs">
            {data.summary?.totalDelegasi ?? 0} Delegasi
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {(data.summary?.totalTitikMukim ?? 0) + (data.summary?.totalTitikDakwah ?? 0)} Titik
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {data.summary?.totalLaporan5 ?? 0} Laporan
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
          <>
            <StatCard
              title="Total Delegasi"
              value={data.summary.totalDelegasi}
              icon={Users}
              href="/dashboard/safari/delegasi"
            />
            <StatCard
              title="Titik Mukim"
              value={data.summary.totalTitikMukim}
              icon={MapPinned}
              href="/dashboard/safari/titik-mukim"
            />
            <StatCard
              title="Titik Dakwah"
              value={data.summary.totalTitikDakwah}
              icon={Building2}
              href="/dashboard/safari/titik-dakwah"
            />
            <StatCard
              title="Laporan 5 (I-V)"
              value={data.summary.totalLaporan5}
              icon={FileText}
              href="/dashboard/safari/laporan5"
            />
          </>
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
                transition={t(index * 0.05)}
              >
                <Card className="h-full transition-all hover:shadow-lg hover:border-primary/30 cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                      {card.icon && <DynamicIcon name={card.icon} />}
                    </div>
                    <div className="text-3xl font-bold text-foreground">{card.value}</div>
                    {card.description && (
                      <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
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
                transition={t(index * 0.05)}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="py-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Status:{" "}
                          <Badge
                            variant="secondary"
                            className={statusStyles[item.status] || ""}
                          >
                            {item.status}
                          </Badge>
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
            <StatCardSimple
              title="Jurnal Pending Approval"
              value={data.summary.jurnalPendingApproval}
              icon={AlertCircle}
              href="/dashboard/safari/jurnal"
            />
            <StatCardSimple
              title="Jurnal Hari Ini"
              value={data.summary.jurnalToday}
              icon={Clock}
              href="/dashboard/safari/jurnal"
            />
            <StatCardSimple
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
