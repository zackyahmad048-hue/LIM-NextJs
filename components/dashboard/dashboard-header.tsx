// components/dashboard/dashboard-header.tsx
"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlusIcon } from "lucide-react";
import { getLetterActionsForRole } from "@/modules/authorization/domain/matrix";
import type { Role } from "@/generated/client";

interface DashboardHeaderProps {
  email: string;
  role?: Role;
  gregorian: string;
  hijriLabel: string;
}

export function DashboardHeader({ email, role, gregorian, hijriLabel }: DashboardHeaderProps) {
  const canCreateLetter = role ? getLetterActionsForRole(role).includes("create") : false;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Konsol Pusat
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Masuk sebagai {email}
          </p>
        </div>
        {canCreateLetter && (
          <Link href="/dashboard/letters/new" className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground hover:bg-primary/80">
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