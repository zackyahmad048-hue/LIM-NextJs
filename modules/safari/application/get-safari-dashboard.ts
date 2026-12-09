// modules/safari/application/get-safari-dashboard.ts
import { prisma } from "@/lib/prisma";
import { getTenantContext } from "@/lib/tenant-context";
import { tenantUnitIdFilter } from "@/lib/tenant-query-helpers";
import type { SafariDashboardData, SafariDashboardCard, SafariDashboardQueueItem } from "@/modules/safari/domain/safari-dashboard.types";
import type { DashboardActor } from "@/modules/shared/application/shared-types";

// Role allowlist for Safari dashboard
const SAFARI_DASHBOARD_ROLES = new Set([
  "OWNER",
  "ADMIN_BIDANG_SAFARI",
  "PW",
  "PC",
  "PANITIA_SAFARI_DAERAH",
  "DELEGASI_SAFARI_DAERAH",
]);

// Get role-specific cards
async function getCards(actor: DashboardActor): Promise<SafariDashboardCard[]> {
  if (!SAFARI_DASHBOARD_ROLES.has(actor.role)) return [];

  const tenantContext = getTenantContext();
  const unitId = tenantContext?.unitId;

  // Count queries for different entities
  const [
    totalDelegasi,
    totalTitikMukim,
    totalTitikDakwah,
    totalLaporan5,
    jurnalPendingApproval,
    jurnalToday,
  ] = await Promise.all([
    prisma.delegasiSafari.count({
      where: {
        ...(unitId ? tenantUnitIdFilter(tenantContext) : {}),
      },
    }),
    prisma.titikMukim.count({
      where: {
        ...(unitId ? tenantUnitIdFilter(tenantContext) : {}),
      },
    }),
    prisma.titikDakwah.count({
      where: {
        ...(unitId ? tenantUnitIdFilter(tenantContext) : {}),
      },
    }),
    prisma.laporan5.count({
      where: {
        ...(unitId ? tenantUnitIdFilter(tenantContext) : {}),
      },
    }),
    prisma.approvalJurnal.count({
      where: {
        isApproved: false,
        ...(tenantContext?.unitId
          ? { delegasi: { unitId: tenantContext.unitId } }
          : {}),
      },
    }),
    prisma.jurnalHarianSafari.count({
      where: {
        tanggal: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
        ...(unitId ? tenantUnitIdFilter(tenantContext) : {}),
      },
    }),
  ]);

  const cards: Record<string, SafariDashboardCard[]> = {
    ADMIN_BIDANG_SAFARI: [
      { title: "Total Daerah", value: totalTitikMukim, icon: "MapPinned", href: "/dashboard/safari/titik-mukim", description: "Titik mukim & dakwah" },
      { title: "Delegasi", value: totalDelegasi, icon: "Users", href: "/dashboard/safari/delegasi", description: "Delegasi aktif" },
      { title: "Titik Dakwah", value: totalTitikDakwah, icon: "Building2", href: "/dashboard/safari/titik-dakwah", description: "Masjid & mushola" },
      { title: "Laporan Masuk", value: totalLaporan5, icon: "FileText", href: "/dashboard/safari/laporan5", description: "Laporan 5 (I-V)" },
    ],
    PANITIA_SAFARI_DAERAH: [
      { title: "Delegasi", value: totalDelegasi, icon: "Users", href: "/dashboard/safari/delegasi", description: "Delegasi daerah" },
      { title: "Titik (Mukim & Dakwah)", value: totalTitikMukim + totalTitikDakwah, icon: "MapPinned", href: "/dashboard/safari/titik-mukim", description: "Lokasi di wilayah" },
      { title: "Laporan ke-n", value: totalLaporan5, icon: "FileText", href: "/dashboard/safari/laporan5", description: "Laporan 5 (I-V) ke Pusat" },
    ],
    PC: [
      { title: "Titik di Wilayah", value: totalTitikMukim + totalTitikDakwah, icon: "MapPinned", href: "/dashboard/safari/titik-mukim", description: "Titik mukim & dakwah" },
      { title: "Anggaran", value: 0, icon: "CreditCard", href: "/dashboard/safari/anggaran", description: "Pengajuan & realisasi" },
      { title: "Status LPJ", value: totalLaporan5, icon: "FileCheck", href: "/dashboard/safari/laporan5", description: "LPJ daerah" },
    ],
    PW: [
      { title: "Titik di Wilayah", value: totalTitikMukim + totalTitikDakwah, icon: "MapPinned", href: "/dashboard/safari/titik-mukim", description: "Titik mukim & dakwah" },
      { title: "Setujui Anggaran", value: 0, icon: "CheckCircle", href: "/dashboard/safari/anggaran", description: "Persetujuan dana" },
      { title: "Terima LPJ", value: totalLaporan5, icon: "FileCheck", href: "/dashboard/safari/laporan5", description: "LPJ dari daerah" },
    ],
    DELEGASI_SAFARI_DAERAH: [
      { title: "Titik Tugas", value: 1, icon: "MapPin", href: "/dashboard/safari/titik-mukim", description: "Mukim & dakwah" },
      { title: "Mediator", value: 0, icon: "UserCheck", href: "/dashboard/safari/mediator", description: "Penghubung masyarakat" },
      { title: "Jurnal Terisi", value: jurnalToday, icon: "BookOpen", href: "/dashboard/safari/jurnal", description: "Hari ini" },
    ],
  };

  return cards[actor.role] || [];
}

// Get role-specific task queue
async function getQueue(actor: DashboardActor): Promise<SafariDashboardQueueItem[]> {
  if (!SAFARI_DASHBOARD_ROLES.has(actor.role)) return [];

  const tenantContext = getTenantContext();
  const unitId = tenantContext?.unitId;

  switch (actor.role) {
    case "ADMIN_BIDANG_SAFARI": {
      const [poskoPending, lpjPending, jurnalPending] = await Promise.all([
        prisma.basecamp.count({
          where: {
            status: "AKTIF",
            ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
          },
        }),
        prisma.laporan5.count({
          where: {
            status: "DIKIRIM",
            ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
          },
        }),
        prisma.approvalJurnal.count({
          where: {
            isApproved: false,
            ...(tenantContext?.unitId
              ? { delegasi: { unitId: tenantContext.unitId } }
              : {}),
          },
        }),
      ]);
      return [
        { id: "posko-pending", title: "Persetujuan posko", status: "pending", link: "/dashboard/safari/basecamp", metadata: { count: String(poskoPending) } },
        { id: "lpj-pending", title: "LPJ menunggu review", status: "pending", link: "/dashboard/safari/laporan5", metadata: { count: String(lpjPending) } },
        { id: "jurnal-pending", title: "Jurnal menunggu approval", status: "pending", link: "/dashboard/safari/jurnal", metadata: { count: String(jurnalPending) } },
      ];
    }

    case "PANITIA_SAFARI_DAERAH": {
      const [pendingLaporan, pendingJurnal] = await Promise.all([
        prisma.laporan5.count({
          where: {
            status: "DRAFT",
            ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
          },
        }),
        prisma.approvalJurnal.count({
          where: {
            isApproved: false,
            ...(tenantContext?.unitId
              ? { delegasi: { unitId: tenantContext.unitId } }
              : {}),
          },
        }),
      ]);
      return [
        { id: "pending-laporan", title: "Laporan ke-n (Draft)", status: "draft", link: "/dashboard/safari/laporan5", metadata: { count: String(pendingLaporan) } },
        { id: "pending-jurnal", title: "Jurnal menunggu approval", status: "pending", link: "/dashboard/safari/jurnal", metadata: { count: String(pendingJurnal) } },
      ];
    }

    case "PC": {
      const pendingLpj = await prisma.laporan5.count({
        where: {
          status: "DIKIRIM",
          ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
        },
      });
      return [
        { id: "pending-anggaran", title: "Setujui anggaran", status: "pending", link: "/dashboard/safari/anggaran", metadata: { count: "0" } },
        { id: "pending-evaluasi", title: "Evaluasi mingguan", status: "pending", link: "/dashboard/safari/sidak", metadata: { count: "0" } },
        { id: "pending-lpj", title: "Terima LPJ daerah", status: "pending", link: "/dashboard/safari/laporan5", metadata: { count: String(pendingLpj) } },
      ];
    }

    case "PW": {
      const pendingLpj = await prisma.laporan5.count({
        where: {
          status: "DIKIRIM",
          ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
        },
      });
      return [
        { id: "pending-anggaran", title: "Setujui anggaran", status: "pending", link: "/dashboard/safari/anggaran", metadata: { count: "0" } },
        { id: "pending-evaluasi", title: "Evaluasi mingguan", status: "pending", link: "/dashboard/safari/sidak", metadata: { count: "0" } },
        { id: "pending-lpj", title: "Terima LPJ daerah", status: "pending", link: "/dashboard/safari/laporan5", metadata: { count: String(pendingLpj) } },
      ];
    }

    case "DELEGASI_SAFARI_DAERAH": {
      const delegasi = await prisma.delegasiSafari.findFirst({
        where: { userId: actor.id, status: "AKTIF" },
        select: { id: true, titikMukimId: true, titikDakwahId: true },
      });

      if (!delegasi) {
        return [{ id: "no-delegasi", title: "Tidak memiliki tugas aktif", status: "info", link: "/dashboard/safari/jurnal" }];
      }

      const [jurnalToday, mediatorCount] = await Promise.all([
        prisma.jurnalHarianSafari.count({
          where: {
            delegasiId: delegasi.id,
            tanggal: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)),
              lt: new Date(new Date().setHours(23, 59, 59, 999)),
            },
          },
        }),
        prisma.delegasiMediator.count({
          where: { delegasiId: delegasi.id },
        }),
      ]);
      return [
        { id: "jurnal-today", title: "Isi jurnal hari ini", status: jurnalToday === 0 ? "pending" : "done", link: "/dashboard/safari/jurnal", metadata: { count: String(jurnalToday) } },
        { id: "mediator", title: `Mediator: ${mediatorCount} orang`, status: "info", link: "/dashboard/safari/mediator", metadata: { count: String(mediatorCount) } },
        { id: "titik-tugas", title: "Titik tugas (mukim & dakwah)", status: "info", link: "/dashboard/safari/titik-mukim", metadata: { count: "2" } },
      ];
    }

    default:
      return [];
  }
}

// Main function
export async function getSafariDashboardData(actor: DashboardActor) {
  if (!SAFARI_DASHBOARD_ROLES.has(actor.role)) {
    return { role: actor.role, cards: [], queue: [], summary: undefined };
  }

  const tenantContext = getTenantContext();
  const unitId = tenantContext?.unitId;

  const [
    cards,
    queue,
    totalDelegasi,
    totalTitikMukim,
    totalTitikDakwah,
    totalLaporan5,
    jurnalPendingApproval,
    jurnalToday,
  ] = await Promise.all([
    getCards(actor),
    getQueue(actor),
    prisma.delegasiSafari.count({
      where: { ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}) },
    }),
    prisma.titikMukim.count({
      where: { ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}) },
    }),
    prisma.titikDakwah.count({
      where: { ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}) },
    }),
    prisma.laporan5.count({
      where: { ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}) },
    }),
    prisma.approvalJurnal.count({
      where: {
        isApproved: false,
        ...(tenantContext?.unitId
          ? { delegasi: { unitId: tenantContext.unitId } }
          : {}),
      },
    }),
    prisma.jurnalHarianSafari.count({
      where: {
        tanggal: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
        ...(unitId ? tenantUnitIdFilter(getTenantContext()) : {}),
      },
    }),
  ]);

  return {
    role: actor.role,
    cards,
    queue,
    summary: {
      totalDelegasi,
      totalTitikMukim,
      totalTitikDakwah,
      totalLaporan5,
      jurnalPendingApproval,
      jurnalToday,
    },
  };
}