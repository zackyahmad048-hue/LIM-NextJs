"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Unit usaha & program di bawah LIM. Logo putih transparan di public/unit (tinggi asli 192 px).
const units = [
  { src: "/unit/psr.webp", alt: "Pesantren Ramadan", width: 171 },
  { src: "/unit/pesra.webp", alt: "PESRA Pondok Pesantren Lirboyo", width: 206 },
  { src: "/unit/lim-production.webp", alt: "LIM Production", width: 262 },
  { src: "/unit/lim-store.webp", alt: "LIM Store", width: 448 },
  { src: "/unit/lim-mart.webp", alt: "LIM Mart", width: 151 },
] as const;

const HEIGHT = 192;

function LogoSet({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16" aria-hidden={hidden || undefined}>
      {/* Set diulang beberapa kali agar satu "track" selalu lebih lebar dari layar terlebar */}
      {[0, 1, 2, 3].flatMap((rep) =>
        units.map((unit) => (
          <li key={`${rep}-${unit.src}`} className="shrink-0">
            <Image
              src={unit.src}
              alt={hidden || rep > 0 ? "" : unit.alt}
              width={unit.width}
              height={HEIGHT}
              className="h-11 w-auto select-none opacity-90 transition-opacity duration-200 hover:opacity-100 sm:h-14"
              draggable={false}
            />
          </li>
        )),
      )}
    </ul>
  );
}

/**
 * Pita logo berjalan tanpa putus: dua track identik digeser -50% secara linear.
 * Berhenti saat hover (desktop) dan saat ditekan/tahan (layar sentuh). Pointer events
 * dipakai — bukan `:active` CSS — karena iOS Safari tidak andal memicu :active pada
 * elemen non-interaktif saat sentuh. Diam total bila pengguna memilih reduced motion.
 */
export function UnitLogoMarquee() {
  const [pressed, setPressed] = useState(false);
  return (
    <div
      role="region"
      aria-label="Unit dan program LIM"
      className="group relative overflow-hidden bg-linear-to-r from-chart-1 via-chart-2/90 to-chart-2 py-6 sm:py-8"
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
    >
      {/* Tepi memudar (mask) agar logo tidak terpotong kasar di kedua sisi */}
      <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none",
            pressed && "[animation-play-state:paused]",
          )}
        >
          <LogoSet />
          <LogoSet hidden />
        </div>
      </div>
    </div>
  );
}