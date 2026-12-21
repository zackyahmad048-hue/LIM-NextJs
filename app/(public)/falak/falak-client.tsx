// app/(public)/falak/falak-client.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  RefreshCw,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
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

type ModeWaktu = "standar" | "istiwa";

const NAMA_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const NAMA_HARI = ["Ahad", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const HARI_JUMAT = 5;
const ANGKA_HIJRI = new Intl.NumberFormat("ar-EG-u-nu-arab");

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
  const [arahGeser, setArahGeser] = useState(0);
  const reduceMotion = useReducedMotion();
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
    setArahGeser(Math.sign(selisih));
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
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              Jadwal Shalat Harian
            </h1>
            <div className="mt-4 flex flex-col items-center justify-center gap-2 text-muted-foreground sm:flex-row">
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

          {/* Lintasan waktu shalat */}
          {!loading && !error && waktu && (
            <div className="relative mx-auto mb-5 h-10" aria-hidden="true">
              <div className="absolute inset-x-0 top-5 border-t border-dashed border-primary/30" />
              {daftarShalat.map(([shalat], i) => (
                <span
                  key={shalat}
                  className={cn(
                    "absolute top-4.5 size-2.5 -translate-x-1/2 rounded-full border-2 border-card transition-colors motion-reduce:transition-none",
                    i === indeksBerikut
                      ? "bg-primary ring-4 ring-primary/15"
                      : "bg-muted-foreground/50",
                  )}
                  style={{ left: `${((i + 0.5) / daftarShalat.length) * 100}%` }}
                />
              ))}
            </div>
          )}

          {/* Jam shalat */}
          {!loading && !error && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {daftarShalat.map(([shalat, jam]) => (
                <div
                  key={shalat}
                  className="flex flex-col items-center justify-center rounded-lg border bg-card p-5 text-center"
                >
                  <span className="text-sm font-medium text-muted-foreground">{shalat}</span>
                  <span className="mt-2 text-2xl font-semibold text-foreground tabular-nums">{jam}</span>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-lg border bg-card" />
              ))}
            </div>
          )}

          {/* Kalender bulan: angka Masehi besar, Hijri kecil, pasaran Jawa */}
          {infoBulan && (
            <section className="mt-6" aria-label="Kalender jadwal shalat sebulan">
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
                        "flex-1 rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:flex-none",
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
                  initial={reduceMotion ? false : { opacity: 0, x: arahGeser * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: arahGeser * -24 }}
                  transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-lg border border-primary/40 bg-card"
                >
                  <div className="grid grid-cols-7 border-b border-primary/30 bg-muted/40">
                    {NAMA_HARI.map((nama, i) => (
                      <div
                        key={nama}
                        className={cn(
                          "border-r border-primary/30 px-1 py-2 text-center text-sm font-medium last:border-r-0",
                          i === HARI_JUMAT ? "text-success" : "text-muted-foreground",
                        )}
                      >
                        {nama}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 border-l border-primary/30">
                    {selGrid.map((sel, i) => {
                      const dipilih = samaHari(sel.tanggal, tanggalDipilih);
                      const adalahHariIni = samaHari(sel.tanggal, hariIni);
                      const jumat = sel.tanggal.getDay() === HARI_JUMAT;
                      const isiSel = (
                        <>
                          <span className={cn(
                            "absolute left-1 top-1 text-sm leading-none",
                            dipilih ? "text-primary-foreground/80" : "text-muted-foreground",
                          )}>
                            {sel.hijri}
                          </span>
                          <span className={cn(
                            "text-xl font-bold tabular-nums sm:text-2xl",
                            jumat && sel.dalamBulan && !dipilih && "text-success",
                          )}>
                            {sel.tanggal.getDate()}
                          </span>
                          <span className={cn(
                            "mt-1 max-w-full truncate px-0.5 text-sm leading-none uppercase",
                            dipilih ? "text-primary-foreground/85" : "text-muted-foreground",
                          )}>
                            {sel.pasaran}
                          </span>
                          {adalahHariIni && (
                            <span className="absolute bottom-1.5 size-1.5 rounded-full bg-current opacity-70" />
                          )}
                        </>
                      );

                      if (!sel.dalamBulan) {
                        return (
                          <div
                            key={i}
                            aria-hidden="true"
                            className="relative flex h-24 flex-col items-center justify-center border-b border-r border-primary/30 text-muted-foreground/40"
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
                            "relative flex h-24 flex-col items-center justify-center border-b border-r border-primary/30 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none",
                            dipilih
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-muted/50",
                            adalahHariIni && !dipilih && "ring-1 ring-inset ring-primary",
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
  );
}
