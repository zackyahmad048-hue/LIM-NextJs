// app/(public)/falak/falak-client.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  Loader2,
  MapPin,
  Moon,
  RefreshCw,
  Star,
  Sun,
  Sunrise,
  Sunset,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION, enterTransition } from "@/components/motion/motion-tokens";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { keHijri, keJawa } from "@/modules/falak/application/kalender-tanggal";
import {
  getJadwal,
  deteksiLokasi,
  bacaLokasi,
  simpanLokasi,
  hapusLokasi,
  bacaJadwalCache,
  simpanJadwalCache,
  jamKini,
  LOKASI_DEFAULT,
  type JadwalLengkap,
  type LokasiFalak,
} from "@/lib/digital-falak";
import { FalakHero } from "./falak-hero";

type ModeWaktu = "standar" | "istiwa";

const NAMA_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const NAMA_HARI = ["Ahad", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const HARI_JUMAT = 5;
const ANGKA_HIJRI = new Intl.NumberFormat("ar-EG-u-nu-arab");

// Urutan waktu shalat yang ditampilkan (cocokkan daftarShalat di bawah).
const URUTAN_TAMPIL: string[] = ["subuh", "terbit", "dzuhur", "ashar", "maghrib", "isya"];
// Ikon kecil per waktu shalat (yang sudah ada di repositori melalui lucide-react).
const IKON_SHALAT: Record<string, React.ElementType> = {
  subuh: Moon,
  terbit: Sunrise,
  dzuhur: Sun,
  ashar: Clock,
  maghrib: Sunset,
  isya: Star,
};

function samaHari(a: Date, b: Date | null): boolean {
  return !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export function FalakClient() {
  const [location, setLocation] = useState<LokasiFalak>(LOKASI_DEFAULT);
  const [jadwal, setJadwal] = useState<JadwalLengkap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<ModeWaktu>("standar");
  const [isDetecting, setIsDetecting] = useState(false);
  const [tanggalDipilih, setTanggalDipilih] = useState<Date | null>(null);
  const [hariIni, setHariIni] = useState<Date | null>(null);
  const fetchIdRef = useRef(0);
  const cacheJadwalRef = useRef(new Map<string, JadwalLengkap>());

  useEffect(() => {
    queueMicrotask(() => {
      const sekarang = new Date();
      setLocation(bacaLokasi());
      setHariIni(sekarang);
      setTanggalDipilih(sekarang);
    });
  }, []);

  const muatRef = useRef<(loc: LokasiFalak, tanggal: Date) => Promise<void>>(
    async () => {},
  );
  useEffect(() => {
    muatRef.current = async (loc: LokasiFalak, tanggal: Date) => {
      const fetchId = ++fetchIdRef.current;
      const kunci = `${loc.latitude},${loc.longitude},${tanggal.getFullYear()}-${tanggal.getMonth() + 1}-${tanggal.getDate()}`;
      const tersimpan = cacheJadwalRef.current.get(kunci);
      const adalahHariIni = samaHari(tanggal, hariIni);

      try {
        setLoading(true);
        setError(null);
        try {
          const hasil = tersimpan ?? (await getJadwal(loc, tanggal));
          if (fetchId !== fetchIdRef.current) return;
          setJadwal(hasil);
          setStale(false);
          cacheJadwalRef.current.set(kunci, hasil);
          if (adalahHariIni) simpanJadwalCache(loc, hasil);
        } catch (err) {
          if (fetchId !== fetchIdRef.current) return;
          const cached = adalahHariIni ? bacaJadwalCache(loc) : null;
          if (cached) {
            setJadwal(cached);
            setStale(true);
          } else {
            setError(err instanceof Error ? err.message : "Gagal memuat jadwal");
          }
        }
      } finally {
        if (fetchId === fetchIdRef.current) setLoading(false);
      }
    };
  }, [hariIni]);

  useEffect(() => {
    if (!tanggalDipilih) return;
    queueMicrotask(() => void muatRef.current(location, tanggalDipilih));
  }, [location, tanggalDipilih]);

  async function handleDetectLocation() {
    if (!navigator.geolocation) {
      toast.error("Browser Anda tidak mendukung deteksi lokasi");
      return;
    }

    setIsDetecting(true);
    try {
      const lokasiBaru = await deteksiLokasi();
      setLocation(lokasiBaru);
      simpanLokasi(lokasiBaru);
      toast.success(`Lokasi diperbarui: ${lokasiBaru.name}`);
    } catch (err) {
      const geoError = err as GeolocationPositionError;
      const pesan: Record<number, string> = {
        [geoError.PERMISSION_DENIED]:
          "Izin lokasi ditolak. Gunakan lokasi default (Lirboyo).",
        [geoError.POSITION_UNAVAILABLE]: "Informasi lokasi tidak tersedia",
        [geoError.TIMEOUT]: "Waktu deteksi lokasi habis",
      };
      toast.error(pesan[geoError.code] ?? "Gagal mendeteksi lokasi");
    } finally {
      setIsDetecting(false);
    }
  }

  function handleResetLocation() {
    setLocation(LOKASI_DEFAULT);
    hapusLokasi();
    toast.success("Lokasi direset ke Markaz Lirboyo");
  }

  const hijriDipilih = tanggalDipilih ? keHijri(tanggalDipilih) : null;
  const jawaDipilih = tanggalDipilih ? keJawa(tanggalDipilih) : null;
  const waktu = jadwal ? (mode === "istiwa" ? jadwal.wis : jadwal.ws) : null;
  const daftarShalat: Array<[string, string]> = waktu
    ? [
        ["Subuh", waktu.subuh],
        ["Terbit", waktu.terbit],
        ["Dzuhur", waktu.dzuhur],
        ["Ashar", waktu.ashar],
        ["Maghrib", waktu.maghrib],
        ["Isya", waktu.isya],
      ]
    : [];

  // new Date() tanpa argumen dilarang saat render Client Component di Next.js 16.
  const jamSekarang = jamKini(tanggalDipilih ?? new Date(0), jadwal?.selisih);
  const indeksBerikut = daftarShalat.findIndex(([, jam]) => jam > jamSekarang);

  const infoBulan = tanggalDipilih && {
    tahun: tanggalDipilih.getFullYear(),
    bulan: tanggalDipilih.getMonth(),
    jumlahHari: new Date(
      tanggalDipilih.getFullYear(),
      tanggalDipilih.getMonth() + 1,
      0,
    ).getDate(),
    kolomPertama: new Date(
      tanggalDipilih.getFullYear(),
      tanggalDipilih.getMonth(),
      1,
    ).getDay(),
  };

  const hijriAwal = infoBulan ? keHijri(new Date(infoBulan.tahun, infoBulan.bulan, 1)) : null;
  const hijriAkhir = infoBulan
    ? keHijri(new Date(infoBulan.tahun, infoBulan.bulan + 1, 0))
    : null;
  const subJudul = hijriAwal && hijriAkhir
    ? hijriAwal.bulan === hijriAkhir.bulan && hijriAwal.tahun === hijriAkhir.tahun
      ? `${hijriAwal.namaBulan} ${hijriAwal.tahun}`
      : `${hijriAwal.namaBulan} - ${hijriAkhir.namaBulan} ${hijriAkhir.tahun}`
    : "";

  // 6 baris x 7 kolom, mengikuti tampilan kalender NU Online / Digital Falak.
  const selGrid = infoBulan
    ? Array.from({ length: 42 }, (_, i) => {
        const tanggal = new Date(
          infoBulan.tahun,
          infoBulan.bulan,
          1 - infoBulan.kolomPertama + i,
        );
        const hijri = keHijri(tanggal);
        const jawa = keJawa(tanggal);
        return {
          tanggal,
          dalamBulan: tanggal.getMonth() === infoBulan.bulan,
          hijri: hijri ? ANGKA_HIJRI.format(hijri.hari) : "",
          pasaran: jawa.pasaran,
        };
      })
    : [];

  function pindahBulan(selisih: number) {
    if (!tanggalDipilih) return;
    setTanggalDipilih(
      new Date(
        tanggalDipilih.getFullYear(),
        tanggalDipilih.getMonth() + selisih,
        1,
      ),
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-left">
            <h1 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              Jadwal Shalat Harian
            </h1>
            <div className="mt-4 flex flex-col items-start gap-2 text-muted-foreground sm:flex-row">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-medium">{location.name}</span>
              </div>
              {location.name !== LOKASI_DEFAULT.name && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-11 md:size-7"
                  onClick={handleResetLocation}
                  aria-label="Reset ke Markaz Lirboyo"
                  title="Reset ke Markaz Lirboyo"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDetectLocation}
                disabled={isDetecting}
              >
                {isDetecting ? (
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <MapPin className="mr-2 h-3.5 w-3.5" />
                )}
                Lokasi Saya
              </Button>
            </div>
            {jawaDipilih && (
              <p className="mt-3 text-sm text-muted-foreground">
                {[
                  tanggalDipilih?.toLocaleDateString("id-ID", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }),
                  hijriDipilih
                    ? `${hijriDipilih.hari} ${hijriDipilih.namaBulan} ${hijriDipilih.tahun} H`
                    : null,
                  `${jawaDipilih.tanggal} ${jawaDipilih.bulan} ${jawaDipilih.tahun} ${jawaDipilih.namaTahun}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-8">
            <div className="flex flex-col gap-6">
              {!(error && !jadwal) && (
                <FalakHero jadwal={jadwal} loading={loading} mode={mode} setMode={setMode} />
              )}

          {error && !loading && (
            <div className="mb-6 flex items-center gap-3 rounded-md border border-destructive/20 bg-destructive/5 p-4">
              <AlertCircle className="h-5 w-5 shrink-0 text-destructive" />
              <div className="flex-1">
                <p className="text-sm font-medium text-destructive">Gagal memuat jadwal</p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  tanggalDipilih &&
                  void muatRef.current(location, tanggalDipilih)
                }
              >
                <RefreshCw className="mr-2 h-3 w-3" />
                Coba Lagi
              </Button>
            </div>
          )}

          {stale && (
            <p className="mb-4 rounded-md bg-warning/10 px-3 py-2 text-center text-sm text-warning-foreground">
              API sedang tidak tersedia — menampilkan data terakhir yang tersimpan.
            </p>
          )}

          {/* Daftar waktu shalat (satu kartu vertikal, 6 baris) */}
          {!loading && !error && waktu && (
            <ul className="divide-y divide-border/60">
              {daftarShalat.map(([nama, jam], i) => {
                const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
                const isNext = indeksBerikut !== -1 && i === indeksBerikut;
                const kunci = URUTAN_TAMPIL[i];
                const Icon = isPassed ? Check : IKON_SHALAT[kunci];
                return (
                  <li
                    key={kunci}
                    aria-current={isNext ? "time" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-3 px-3 py-2.5 text-sm transition-colors",
                      isPassed
                        ? "opacity-60"
                        : isNext
                          ? "rounded-full bg-primary/10"
                          : "",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span
                        className={cn(
                          isNext ? "font-semibold" : "",
                          "text-foreground",
                        )}
                      >
                        {nama}
                      </span>
                    </div>
                    <span
                      className={cn(
                        isNext ? "font-semibold" : "",
                        "tabular-nums text-foreground",
                      )}
                    >
                      {jam}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {loading && (
            <ul className="divide-y divide-border/60">
              {Array.from({ length: 6 }).map((_, i) => (
                <li key={i} className="flex items-center justify-between px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-pulse rounded-full bg-muted" />
                    <div className="h-3 w-16 animate-pulse rounded bg-muted" />
                  </div>
                  <div className="h-4 w-12 animate-pulse rounded bg-muted" />
                </li>
              ))}
            </ul>
          )}
          </div>
          <div className="flex flex-col gap-6">
          {/* Kalender bulan: angka Masehi besar, Hijri kecil, pasaran Jawa */}
          {infoBulan && (
            <section aria-label="Kalender jadwal shalat sebulan">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-11 md:size-8"
                  onClick={() => pindahBulan(-1)}
                  aria-label="Bulan sebelumnya"
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <div className="min-w-0 flex-1 text-center">
                  <h2 className="truncate text-lg font-semibold text-foreground" aria-live="polite">
                    {NAMA_BULAN[infoBulan.bulan]} {infoBulan.tahun}
                  </h2>
                  <p className="truncate text-sm text-muted-foreground">{subJudul}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-11 md:size-8"
                  onClick={() => pindahBulan(1)}
                  aria-label="Bulan berikutnya"
                >
                  <ChevronRight className="size-4" />
                </Button>
                <div
                  className="ml-auto flex w-full rounded-md bg-muted p-0.5 sm:w-auto"
                  role="group"
                  aria-label="Standar waktu"
                >
                  {(["standar", "istiwa"] as const).map((pilihan) => (
                    <button
                      key={pilihan}
                      type="button"
                      onClick={() => setMode(pilihan)}
                      aria-pressed={mode === pilihan}
                      className={cn(
                        "flex-1 min-h-11 rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:flex-none sm:min-h-0 sm:py-1.5",
                        mode === pilihan
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground",
                      )}
                    >
                      {pilihan === "standar" ? "Standar" : "Istiwa'"}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={infoBulan.tahun * 12 + infoBulan.bulan}
                  initial={{ opacity: 0, y: MOTION.enterY }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: MOTION.exitY }}
                  transition={enterTransition()}
                  className="rounded-lg border border-primary/40 bg-card"
                >
                  <div className="grid grid-cols-7 gap-1 px-1">
                    {NAMA_HARI.map((nama, i) => (
                      <div
                        key={nama}
                        className={cn(
                          "px-1 py-1 text-center text-sm font-medium",
                          i === HARI_JUMAT ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {nama}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 px-1">
                    {selGrid.map((sel, i) => {
                      const dipilih = samaHari(sel.tanggal, tanggalDipilih);
                      const adalahHariIni = samaHari(sel.tanggal, hariIni);
                      const isiSel = (
                        <>
                          <span
                            className={cn(
                              "absolute left-1 top-1 text-[9px] leading-none",
                              adalahHariIni
                                ? "text-primary-foreground/90"
                                : dipilih
                                  ? "text-primary-foreground/80"
                                  : "text-foreground",
                            )}
                          >
                            {sel.hijri}
                          </span>
                          <span
                            className={cn(
                              "text-base font-medium tabular-nums",
                              adalahHariIni ? "text-primary-foreground" : "text-foreground",
                            )}
                          >
                            {sel.tanggal.getDate()}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 text-[9px] leading-none uppercase px-0.5",
                              adalahHariIni
                                ? "text-primary-foreground/90"
                                : dipilih
                                  ? "text-primary-foreground/80"
                                  : "text-foreground",
                            )}
                          >
                            {sel.pasaran}
                          </span>
                        </>
                      );

                      if (!sel.dalamBulan) {
                        return (
                          <div
                            key={i}
                            aria-hidden="true"
                            className="relative flex flex-col items-center justify-center rounded-xl py-1.5 text-muted-foreground/40"
                          >
                            {isiSel}
                          </div>
                        );
                      }
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setTanggalDipilih(sel.tanggal)}
                          aria-label={`${sel.tanggal.getDate()} ${NAMA_BULAN[infoBulan.bulan]} ${infoBulan.tahun}, ${sel.pasaran}`}
                          aria-current={adalahHariIni ? "date" : undefined}
                          aria-pressed={dipilih}
                          className={cn(
                            "relative flex flex-col items-center justify-center rounded-xl py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none",
                            adalahHariIni
                              ? "bg-primary rounded-full text-primary-foreground"
                              : dipilih
                                ? "ring-2 ring-primary"
                                : "hover:bg-muted/50",
                          )}
                        >
                          {isiSel}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="mt-3 text-sm text-muted-foreground">
                Angka kecil = tanggal Hijri · Pasaran mengikuti kalender Jawa · Waktu dari Digital Falak
                {jawaDipilih &&
                  ` · Jawa: ${jawaDipilih.tanggal} ${jawaDipilih.bulan} ${jawaDipilih.tahun} ${jawaDipilih.namaTahun}`}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
      </div>
    </div>
  );
}
