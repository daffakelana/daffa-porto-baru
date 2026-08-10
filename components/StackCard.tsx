"use client";

// Pembungkus efek "stack card" saat digulir.
//
// Kuncinya bukan animasi, tapi offset sticky yang bertambah per kartu:
//   kartu 0 menempel di  navbar + 0px
//   kartu 1 menempel di  navbar + 56px
//   kartu 2 menempel di  navbar + 112px
//
// Karena tiap kartu berhenti sedikit lebih rendah dari kartu sebelumnya,
// kartu lama tidak tertutup habis—header setinggi STACK_PEEK tetap
// terlihat dan menumpuk di atas layar. Framer Motion dipakai untuk
// meredupkan kartu yang sudah tertimbun supaya ada kedalaman.
//
// Murni presentational: tidak tahu isi panel maupun sumber datanya.

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/** Tinggi strip yang tetap terlihat dari tiap kartu (px).
 *  Harus sama dengan tinggi header di ProjectSection. */
export const STACK_PEEK = 56;

/** Seberapa gelap kartu saat sudah tertimbun (0 = tidak meredup). */
const MAX_DIM = 0.28;

/** Full-bleed: dipakai overlay agar selebar panel, bukan selebar wrapper. */
const FULL_BLEED_OVERLAY =
  "pointer-events-none absolute left-1/2 top-0 ml-[-50vw] h-full w-screen";

interface StackCardProps {
  children: ReactNode;
  /** Urutan kartu — menentukan offset sticky dan z-index. */
  index: number;
  /** Kartu terakhir tidak tertimbun apa pun, jadi tidak diredupkan. */
  isLast?: boolean;
  /** Tinggi strip yang disisakan tiap kartu. */
  peek?: number;
  /** Titik berhenti kartu pertama. */
  navbarOffset?: string;
}

export function StackCard({
  children,
  index,
  isLast = false,
  peek = STACK_PEEK,
  navbarOffset = "var(--navbar-height)",
}: StackCardProps) {
  // Ref di wrapper luar yang masih mengalir normal. Kalau dipasang di
  // elemen sticky, rect-nya berhenti bergerak dan progress macet di 0.
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // 0 = kartu masih terbuka penuh, 1 = kartu sudah tertimbun.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    mass: 0.4,
    restDelta: 0.001,
  });

  const dimmable = !isLast && !reduceMotion;
  const dim = useTransform(progress, [0, 1], [0, dimmable ? MAX_DIM : 0]);

  return (
    <div ref={ref} className="relative" style={{ zIndex: index + 1 }}>
      <motion.div
        className="sticky"
        style={{ top: `calc(${navbarOffset} + ${index * peek}px)` }}
      >
        {children}

        {/* Peredup — ikut melebar sampai tepi layar seperti panelnya. */}
        <motion.div
          aria-hidden="true"
          className={FULL_BLEED_OVERLAY}
          style={{ opacity: dim, backgroundColor: "#000" }}
        />
      </motion.div>
    </div>
  );
}

export default StackCard;