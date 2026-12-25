// components/dashboard/dashboard-header.tsx
"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlusIcon } from "lucide-react";
import { getLetterActionsForRole } from "@/modules/authorization/domain/matrix";
import { formatRoleLabel } from "@/components/layout/nav-config";
import type { Role } from "@/generated/client";

interface DashboardHeaderProps {
  role?: Role;
  gregorian: string;
  hijriLabel: string;
}

export function DashboardHeader({ role, gregorian, hijriLabel }: DashboardHeaderProps) {
  const canCreateLetter = role ? getLetterActionsForRole(role).includes("create") : false;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Beranda
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {role ? formatRoleLabel(role) : "Ringkasan aktivitas LIM"}
          </p>
        </div>
        {canCreateLetter && (
          <Link href="/dashboard/letters/new" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-3 py-2 text-sm text-primary-foreground hover:bg-primary/90">
            <PlusIcon className="h-4 w-4" />
            Buat surat
          </Link>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="bg-background/50">
          {gregorian}
        </Badge>
        {hijriLabel && (
          <Badge variant="outline" className="bg-background/50">
            Periode: {hijriLabel}
          </Badge>
        )}
      </div>
    </div>
  );
}