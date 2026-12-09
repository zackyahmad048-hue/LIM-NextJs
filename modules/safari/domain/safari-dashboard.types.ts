// modules/safari/domain/safari-dashboard.types.ts
// Data structure for Safari dashboard per role

export interface SafariDashboardCard {
  title: string;
  value: number;
  icon: string; // lucide icon name
  href: string;
  description?: string;
}

export interface SafariDashboardQueueItem {
  id: string;
  title: string;
  status: string;
  link: string;
  metadata?: Record<string, string>;
}

export interface SafariDashboardData {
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