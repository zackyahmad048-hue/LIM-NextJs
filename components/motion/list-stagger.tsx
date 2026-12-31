"use client";

import { Children } from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { MOTION, staggerContainerVariants } from "./motion-tokens";

type ListStaggerProps = {
  children: React.ReactNode;
  className?: string;
  /** Jumlah item pertama yang dianimasikan; sisanya tampil bersamaan tanpa animasi. */
  maxItems?: number;
  /** Jedah antar item dalam milidetik; dibatasi 100 ms (Fase 3). */
  step?: number;
  as?: "div" | "ul";
  "data-slot"?: string;
};

const enterItemVariants: Variants = {
  hidden: { opacity: 0, y: MOTION.enterY },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION.duration, ease: MOTION.easeOut },
  },
};

// Stagger kartu: maksimal 6 item, jeda 20 ms (token), masuk opacity 0 → 1 dengan y 24 → 0.
// Menunggu delayChildren token agar jalan setelah page fade.
// `initial`/`variants` konstan agar markup server === klien. Reduce: MotionProvider
// me-skip y dan mempertahankan fade + stagger. Baris tabel tidak dipakai di sini.
export function ListStagger({
  children,
  className,
  maxItems = MOTION.maxStaggerItems,
  step = MOTION.staggerChildren * 1000,
  as = "div",
  "data-slot": dataSlot,
}: ListStaggerProps) {
  const items = Children.toArray(children);
  const batas = Math.min(items.length, Math.max(0, Math.floor(maxItems)));
  const jedaDetik = Math.max(0, Math.min(step, MOTION.staggerChildren * 1000)) / 1000;
  const Root = as === "ul" ? motion.ul : motion.div;
  const Item = as === "ul" ? motion.li : motion.div;
  const StaticItem = as === "ul" ? "li" : "div";

  return (
    <Root
      data-motion
      data-slot={dataSlot}
      className={cn(className)}
      initial="hidden"
      animate="show"
      variants={staggerContainerVariants(MOTION.delayChildren, jedaDetik)}
    >
      {items.map((child, index) =>
        index < batas ? (
          <Item key={index} data-motion-item variants={enterItemVariants}>
            {child}
          </Item>
        ) : (
          <StaticItem key={index}>{child}</StaticItem>
        ),
      )}
    </Root>
  );
}
