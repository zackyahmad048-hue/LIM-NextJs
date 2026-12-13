// app/dashboard/safari/page.tsx
import { getSession, withModuleGuard } from "@/lib/auth";
import { getSafariDashboardAction } from "@/modules/safari/presentation/actions/get-safari-dashboard.action";
import {
  getRingkasanSafari,
  listDelegasi,
  listKepanitiaanRingkasan,
  listDelegasiYangSudahJurnal,
  listSemuaJurnal,
} from "@/modules/fresh-start/application/jurnal-service";
import { listSemuaLaporan } from "@/modules/fresh-start/application/laporan-service";
import { runWithFreshActor } from "@/modules/fresh-start/infrastructure/fresh-actor";
import { SafariDashboardFresh } from "@/modules/fresh-start/presentation/components/safari-dashboard-fresh";
import { SafariDashboardClient } from "./safari-dashboard-client";

export const instant = false;

// Pengelola yang boleh mengelola halaman laporan delegasi & panitia.
const ROLE_PENGELOLA = new Set(["OWNER", "ADMIN_SEKRETARIAT", "ADMIN_BIDANG_SAFARI"]);

export default async function SafariDashboardPage() {
  const dashboardResult = await withModuleGuard("safari", "read", async () => {
    return getSafariDashboardAction();
  });

  if (dashboardResult === null) {
    return null; // withModuleGuard handles redirect
  }

  if (!dashboardResult.success || !dashboardResult.data) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-destructive">
          Gagal memuat dashboard: {dashboardResult.error ?? "Unknown error"}
        </div>
      </div>
    );
  }

  const session = await getSession();
  const pengelola = session !== null && ROLE_PENGELOLA.has(session.user.role);

  // Pengelola: satu dashboard terpadu dari data fresh (tanpa kartu lama).
  // Role lain tetap pada dashboard lama per-role dari DB utama.
  if (pengelola && session) {
    const fresh = await runWithFreshActor(
      { email: session.user.email, role: session.user.role },
      async (db) => {
        const [ringkasan, delegasiList, kepanitiaanList, sudahJurnalHariIni, semuaJurnal, semuaLaporan] = await Promise.all([
          getRingkasanSafari(db),
          listDelegasi(db),
          listKepanitiaanRingkasan(db),
          listDelegasiYangSudahJurnal(new Date(), db),
          listSemuaJurnal(db),
          listSemuaLaporan(db),
        ]);
        const setJurnalHariIni = new Set(sudahJurnalHariIni);
        const jurnalPerDelegasi: Record<string, typeof semuaJurnal> = {};
        for (const j of semuaJurnal) {
          (jurnalPerDelegasi[j.delegasiId] ??= []).push(j);
        }
        const laporanPerPanitia: Record<string, typeof semuaLaporan> = {};
        for (const l of semuaLaporan) {
          (laporanPerPanitia[l.panitiaSafariDaerahId] ??= []).push(l);
        }
        return {
          ringkasan,
          kepanitiaan: kepanitiaanList,
          jurnalPerDelegasi,
          laporanPerPanitia,
          delegasi: delegasiList.map((d) => ({
            id: d.id,
            nama: d.namaDelegasi,
            safariDaerah: `${d.panitiaSafariDaerah.kodeIndeks} · ${d.panitiaSafariDaerah.nama}`,
            asal: d.asalDaerah || "-",
            pondok:
              d.jenisPondok === "INDUK"
                ? `Induk${d.himpunanPelajar ? ` · ${d.himpunanPelajar}` : ""}`
                : d.jenisPondok === "UNIT"
                  ? `Unit · ${d.unitPondok ?? "-"}`
                  : "-",
            kamar: d.kamar || "-",
            titikMukim: d.titikMukim,
            titikDakwah: d.titikDakwah,
            mediator: d.namaMediator,
            jurnalHariIni: setJurnalHariIni.has(d.id),
            tanggalDaftar: d.createdAt.toISOString(),
          })),
        };
      },
    ).catch(() => null);

    if (fresh) {
      return (
        <SafariDashboardFresh
          ringkasan={fresh.ringkasan}
          delegasi={fresh.delegasi}
          kepanitiaan={fresh.kepanitiaan}
          jurnalPerDelegasi={fresh.jurnalPerDelegasi}
          laporanPerPanitia={fresh.laporanPerPanitia}
        />
      );
    }
  }

  return <SafariDashboardClient data={dashboardResult.data} />;
}
