// app/(public)/falak/falak-client.tsx
"use client";

import { useState, useEffect, useRef } from "react";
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
type ModelKalender = "masehi" | "hijri" | "jawa";

const NAMA_BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const NAMA_HARI = [
  "Ahad",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
const MODEL_KALENDER: ModelKalender[] = ["masehi", "hijri", "jawa"];

function samaHari(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Satu tempat untuk judul bulan dan label sel: tidak ada kaskade mode berulang.
function infoKalender(tanggal: Date, model: ModelKalender) {
  if (model === "hijri") {
    const h = keHijri(tanggal);
    return h
      ? {
          judul: `${h.namaBulan} ${h.tahun} H`,
          label: `${h.hari} ${h.namaBulan}`,
        }
      : {
          judul: NAMA_BULAN[tanggal.getMonth()],
          label: NAMA_HARI[tanggal.getDay()],
        };
  }
  if (model === "jawa") {
    const j = keJawa(tanggal);
    return {
      judul: `${j.bulan} ${j.tahun} ${j.namaTahun}`,
      label: `${j.tanggal} ${j.bulan}`,
    };
  }
  return {
    judul: `${NAMA_BULAN[tanggal.getMonth()]} ${tanggal.getFullYear()}`,
    label: NAMA_HARI[tanggal.getDay()],
  };
}

export function FalakClient() {
  const [location, setLocation] = useState<LokasiFalak>(LOKASI_DEFAULT);
  const [jadwal, setJadwal] = useState<JadwalLengkap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<ModeWaktu>("standar");
  const [modelKalender, setModelKalender] = useState<ModelKalender>("masehi");
  const [isDetecting, setIsDetecting] = useState(false);
  const [tanggalDipilih, setTanggalDipilih] = useState<Date | null>(null);
  // Penanda request terbaru: respons lokasi lama tidak boleh menimpa lokasi baru
  const fetchIdRef = useRef(0);
  const cacheJadwalRef = useRef(new Map<string, JadwalLengkap>());

  useEffect(() => {
    queueMicrotask(() => {
      setLocation(bacaLokasi());
      setTanggalDipilih(new Date());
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
      const hariIni = tanggal.toDateString() === new Date().toDateString();

      try {
        setLoading(true);
        setError(null);
        try {
          const hasil = tersimpan ?? (await getJadwal(loc, tanggal));
          if (fetchId !== fetchIdRef.current) return;
          setJadwal(hasil);
          setStale(false);
          cacheJadwalRef.current.set(kunci, hasil);
          if (hariIni) simpanJadwalCache(loc, hasil);
        } catch (err) {
          if (fetchId !== fetchIdRef.current) return;
          const cached = hariIni ? bacaJadwalCache(loc) : null;
          if (cached) {
            setJadwal(cached);
            setStale(true);
          } else {
            setError(
              err instanceof Error ? err.message : "Gagal memuat jadwal",
            );
          }
        }
      } finally {
        if (fetchId === fetchIdRef.current) setLoading(false);
      }
    };
  }, []);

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

  const jamSekarang = jamKini(new Date(), jadwal?.selisih);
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
  const judulKalender = tanggalDipilih
    ? infoKalender(tanggalDipilih, modelKalender).judul
    : "";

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
          {/* Header */}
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
                  className="h-7 w-7"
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
                <p className="text-sm font-medium text-destructive">
                  Gagal memuat jadwal
                </p>
                <p className="text-xs text-muted-foreground">{error}</p>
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
            <p className="mb-4 rounded-md bg-warning/10 px-3 py-2 text-center text-xs text-warning-foreground">
              API sedang tidak tersedia — menampilkan data terakhir yang
              tersimpan.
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
                    "absolute top-[18px] size-2.5 -translate-x-1/2 rounded-full border-2 border-card transition-colors motion-reduce:transition-none",
                    i === indeksBerikut
                      ? "bg-primary ring-4 ring-primary/15"
                      : "bg-muted-foreground/50",
                  )}
                  style={{
                    left: `${((i + 0.5) / daftarShalat.length) * 100}%`,
                  }}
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
                  <span className="text-xs font-medium text-muted-foreground">
                    {shalat}
                  </span>
                  <span className="mt-2 text-2xl font-semibold text-foreground tabular-nums">
                    {jam}
                  </span>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-lg border bg-card"
                />
              ))}
            </div>
          )}

          {/* Satu baris kontrol + kalender, tepat di bawah jam shalat */}
          {infoBulan && tanggalDipilih && (
            <section
              className="mt-6 rounded-xl border bg-card p-3 sm:p-5"
              aria-label="Kalender jadwal shalat"
            >
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => pindahBulan(-1)}
                    aria-label="Bulan sebelumnya"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <h2
                    className="min-w-0 px-2 text-sm font-semibold text-foreground sm:text-base"
                    aria-live="polite"
                  >
                    {judulKalender}
                  </h2>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => pindahBulan(1)}
                    aria-label="Bulan berikutnya"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="flex rounded-md bg-muted p-0.5"
                    role="group"
                    aria-label="Model kalender"
                  >
                    {MODEL_KALENDER.map((pilihan) => (
                      <button
                        key={pilihan}
                        type="button"
                        onClick={() => setModelKalender(pilihan)}
                        aria-pressed={modelKalender === pilihan}
                        className={cn(
                          "rounded-sm px-2.5 py-1.5 text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                          modelKalender === pilihan
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground",
                        )}
                      >
                        {pilihan}
                      </button>
                    ))}
                  </div>
                  <div
                    className="flex rounded-md bg-muted p-0.5"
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
                          "rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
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
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {NAMA_HARI.map((nama) => (
                  <div
                    key={nama}
                    className="pb-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {nama.slice(0, 3)}
                  </div>
                ))}
                {Array.from({ length: infoBulan.kolomPertama }, (_, i) => (
                  <div key={`kosong-${i}`} aria-hidden />
                ))}
                {Array.from({ length: infoBulan.jumlahHari }, (_, i) => {
                  const tanggal = new Date(
                    infoBulan.tahun,
                    infoBulan.bulan,
                    i + 1,
                  );
                  const dipilih = samaHari(tanggal, tanggalDipilih);
                  const hariIniIni = samaHari(tanggal, new Date());
                  const labelSel = infoKalender(tanggal, modelKalender).label;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTanggalDipilih(tanggal)}
                      aria-label={`${i + 1} ${NAMA_BULAN[infoBulan.bulan]} ${infoBulan.tahun}, ${labelSel}`}
                      aria-current={hariIniIni ? "date" : undefined}
                      aria-pressed={dipilih}
                      className={cn(
                        "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md border border-transparent px-1 py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                        dipilih
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted hover:text-foreground",
                        hariIniIni &&
                          !dipilih &&
                          "border-primary ring-1 ring-primary/40",
                      )}
                    >
                      <span className="text-sm font-semibold tabular-nums">
                        {i + 1}
                      </span>
                      <span
                        className={cn(
                          "w-full truncate text-[10px] leading-tight",
                          dipilih
                            ? "text-primary-foreground/85"
                            : "text-muted-foreground",
                        )}
                      >
                        {labelSel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Waktu dari Digital Falak · Hijri hisab NU Online · Jawa
                Betaljemur
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
