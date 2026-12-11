// app/dashboard/safari/page.tsx
import Link from "next/link";
import { getSession, withModuleGuard } from "@/lib/auth";
import { getSafariDashboardAction } from "@/modules/safari/presentation/actions/get-safari-dashboard.action";
import { getRingkasanSafari, listDelegasi } from "@/modules/fresh-start/application/jurnal-service";
import { runWithFreshActor } from "@/modules/fresh-start/infrastructure/fresh-actor";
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

  const fresh = pengelola && session
    ? await runWithFreshActor(
        { email: session.user.email, role: session.user.role },
        async (db) => {
          const [ringkasan, delegasiList] = await Promise.all([getRingkasanSafari(db), listDelegasi(db)]);
          return { ringkasan, delegasiList };
        },
      ).catch(() => null)
    : null;

  const cards = fresh
    ? [
        { label: "Jumlah Delegasi", hint: "Delegasi terdaftar", value: fresh.ringkasan.delegasi },
        { label: "Jumlah Titik Dakwah", hint: "Titik dakwah unik dari delegasi", value: fresh.ringkasan.titikDakwah },
        { label: "Jumlah Kepanitiaan", hint: "Panitia safari daerah terindeks", value: fresh.ringkasan.kepanitiaan },
        { label: "Jumlah Jurnal yang Telah Masuk", hint: "Formulir jurnal terkirim", value: fresh.ringkasan.jurnalMasuk },
      ]
    : [];

  return (
    <div className="space-y-6">
      {fresh && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <div key={card.label} className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="mt-1 text-2xl font-bold">{card.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
              </div>
            ))}
          </div>

          <section className="space-y-3">
            <h2 className="font-medium">Data Delegasi Safari Ramadan</h2>
            {fresh.delegasiList.length === 0 ? (
              <p className="rounded-lg border p-4 text-sm text-muted-foreground">
                Belum ada delegasi terdaftar. Delegasi dibuat oleh panitia/delegasi melalui formulir Profil Delegasi.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-left">
                    <tr className="border-b">
                      <th className="p-3 whitespace-nowrap">Delegasi</th>
                      <th className="p-3 whitespace-nowrap">Safari Daerah</th>
                      <th className="p-3 whitespace-nowrap">Asal Daerah</th>
                      <th className="p-3 whitespace-nowrap">Pondok</th>
                      <th className="p-3 whitespace-nowrap">Kamar</th>
                      <th className="p-3 whitespace-nowrap">Titik Mukim</th>
                      <th className="p-3 whitespace-nowrap">Titik Dakwah</th>
                      <th className="p-3 whitespace-nowrap">Mediator</th>
                      <th className="p-3 whitespace-nowrap">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fresh.delegasiList.map((d) => (
                      <tr key={d.id} className="border-t">
                        <td className="p-3 whitespace-nowrap font-medium">{d.namaDelegasi}</td>
                        <td className="p-3 whitespace-nowrap">
                          {d.panitiaSafariDaerah.kodeIndeks} · {d.panitiaSafariDaerah.nama}
                        </td>
                        <td className="p-3 whitespace-nowrap">{d.asalDaerah || "-"}</td>
                        <td className="p-3 whitespace-nowrap">
                          {d.jenisPondok === "INDUK"
                            ? `Induk${d.himpunanPelajar ? ` · ${d.himpunanPelajar}` : ""}`
                            : d.jenisPondok === "UNIT"
                              ? `Unit · ${d.unitPondok ?? "-"}`
                              : "-"}
                        </td>
                        <td className="p-3 whitespace-nowrap">{d.kamar || "-"}</td>
                        <td className="p-3">{d.titikMukim}</td>
                        <td className="p-3">{d.titikDakwah}</td>
                        <td className="p-3 whitespace-nowrap">{d.namaMediator}</td>
                        <td className="p-3 whitespace-nowrap">
                          <span className="inline-flex gap-3">
                            <Link href="/dashboard/fresh/jurnal" className="underline">Jurnal</Link>
                            <Link href="/dashboard/fresh/laporan" className="underline">Laporan</Link>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      <SafariDashboardClient data={dashboardResult.data} />
    </div>
  );
}
