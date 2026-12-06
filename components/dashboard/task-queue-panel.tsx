// components/dashboard/task-queue-panel.tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FileText, BookOpenCheck, Megaphone, MapPinned } from "lucide-react";
import { StatusBadge } from "@/components/data/status-badge";
import type { TaskRow, TaskModule } from "@/modules/shared/domain/task-queue.types";

const ease = [0.22, 1, 0.36, 1] as const;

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

interface TaskQueuePanelProps {
  rows: TaskRow[];
}

export function TaskQueuePanel({ rows }: TaskQueuePanelProps) {
  const reduceMotion = useReducedMotion();
  const t = (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay };

  if (rows.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={t(0.1)}
      aria-label="Perlu tindakan Anda"
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <motion.h2
          initial={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.05)}
          className="text-lg font-semibold text-foreground"
        >
          Perlu tindakan Anda
        </motion.h2>
        <motion.a
          href="#kotak-tugas"
          onClick={(e) => {
            e.preventDefault();
            const panel = document.getElementById("kotak-tugas-panel");
            if (panel) {
              panel.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="text-xs text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Buka Kotak Tugas
        </motion.a>
      </div>

      <div
        id="kotak-tugas-panel"
        className="rounded-lg border bg-card/50 backdrop-blur-sm"
      >
        <ul className="divide-y divide-border">
          {rows.map((row, index) => (
            <motion.li
              key={`${row.module}-${row.id}`}
              initial={{ opacity: 0, x: reduceMotion ? 0 : -10 }}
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
                  <StatusBadge label={row.status} variant="warning" />
                  <span className="text-xs text-muted-foreground">
                    {taskModuleLabels[row.module]}
                  </span>
                </div>
              </div>
              <motion.a
                href={row.link}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                Buka
              </motion.a>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}