// components/dashboard/task-queue-panel.tsx
"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FileText, BookOpenCheck, Megaphone, MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, type StatusBadgeVariant } from "@/components/data/status-badge";
import type { TaskRow, TaskModule } from "@/modules/shared/domain/task-queue.types";
import { useMotionTransition } from "@/components/motion/create-motion-transition";

const taskModuleIcons: Record<TaskModule, React.ReactNode> = {
  letters: <FileText className="size-5" />,
  "wajib-khidmah": <BookOpenCheck className="size-5" />,
  "dakwah-digital": <Megaphone className="size-5" />,
  safari: <MapPinned className="size-5" />,
};

const taskModuleLabels: Record<TaskModule, string> = {
  letters: "Persuratan",
  "wajib-khidmah": "Wajib Khidmah",
  "dakwah-digital": "Dakwah Digital",
  safari: "Safari Ramadan",
};

export function taskStatusVariant(status: string): StatusBadgeVariant {
  if (status === "REVIEW" || status.startsWith("PENDING_REVIEW") || status.startsWith("Pending Review")) return "info";
  if (status === "APPROVED" || status === "SENT") return "success";
  if (status === "Pending Approval") return "warning";
  if (status.startsWith("Evaluasi BERAT")) return "danger";
  if (status.startsWith("Evaluasi SEDANG")) return "warning";
  if (status.startsWith("Evaluasi RINGAN")) return "info";
  return "neutral";
}

interface TaskQueuePanelProps {
  rows: TaskRow[];
}

export function TaskQueuePanel({ rows }: TaskQueuePanelProps) {
  const t = useMotionTransition();
  const router = useRouter();
  const isEmpty = rows.length === 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={t(0.1)}
      aria-label="Perlu tindakan Anda"
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.05)}
          className="text-lg font-semibold text-foreground"
        >
          Perlu tindakan Anda
        </motion.h2>
        {!isEmpty && (
          <motion.a
            href="#kotak-tugas"
            onClick={(e) => {
              e.preventDefault();
              const panel = document.getElementById("kotak-tugas-panel");
              if (panel) {
                panel.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Buka Kotak Tugas
          </motion.a>
        )}
      </div>

      <div
        id="kotak-tugas-panel"
        className="rounded-lg border bg-card"
      >
        {isEmpty ? (
          <div className="flex flex-col items-start gap-3 p-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Semua tugas sudah tertangani. Belum ada yang perlu ditindaklanjuti.</p>
            <Button variant="secondary" size="sm" className="min-h-11 lg:min-h-8" onClick={() => router.refresh()}>
              Perbarui data
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border">
          {rows.map((row, index) => (
            <motion.li
              key={`${row.module}-${row.id}`}
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={t(0.05 + index * 0.03)}
              className="group flex items-start justify-between gap-3 rounded-lg border bg-card p-3 text-sm hover:bg-card/80"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{taskModuleIcons[row.module]}</span>
                  <span className="font-medium text-foreground">{row.summary}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge label={row.status} variant={taskStatusVariant(row.status)} />
                  <span className="text-sm text-muted-foreground">
                    {taskModuleLabels[row.module]}
                  </span>
                </div>
              </div>
              <motion.a
                href={row.link}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm font-medium text-primary hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                Buka
              </motion.a>
            </motion.li>
          ))}
          </ul>
        )}
      </div>
    </motion.section>
  );
}