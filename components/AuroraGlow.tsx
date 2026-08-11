"use client";

// Glow gradasi ambient ala layar "deploy berhasil" Vercel: beberapa
// bola warna besar yang diblur berat, bergerak pelan dan saling tumpang
// tindih, lalu ditipiskan di tepi pakai mask supaya menyatu dengan
// background.
//
// Yang dianimasikan hanya transform (x / y / scale) — bukan filter atau
// background — supaya kerjanya di compositor dan tidak memicu repaint.
// Blur-nya dipasang sekali di kontainer, jadi cukup satu lapis filter.
//
// Murni dekoratif: aria-hidden + pointer-events-none.

import { motion, useReducedMotion } from "motion/react";

interface Blob {
  /** Warna inti; ambil dari CSS var supaya bisa beda per tema. */
  color: string;
  /** Ukuran & posisi awal, relatif terhadap kotak induk. */
  size: string;
  left: string;
  top: string;
  /** Jarak tempuh dan durasi satu siklus (detik). */
  drift: { x: number; y: number };
  duration: number;
  delay?: number;
}

const BLOBS: Blob[] = [
  {
    color: "var(--glow-1)",
    size: "34rem",
    left: "-18%",
    top: "-22%",
    drift: { x: 60, y: 40 },
    duration: 18,
  },
  {
    color: "var(--glow-2)",
    size: "28rem",
    left: "35%",
    top: "10%",
    drift: { x: -70, y: 55 },
    duration: 22,
    delay: 1.5,
  },
  {
    color: "var(--glow-3)",
    size: "26rem",
    left: "-5%",
    top: "45%",
    drift: { x: 50, y: -45 },
    duration: 26,
    delay: 3,
  },
];

/** Tepi glow ditipiskan supaya tidak terlihat sebagai kotak. */
const EDGE_MASK =
  "radial-gradient(120% 110% at 30% 35%, #000 25%, rgb(0 0 0 / 55%) 55%, transparent 80%)";

interface AuroraGlowProps {
  className?: string;
  /** Kekuatan keseluruhan (0–1). */
  intensity?: number;
  /** Kekuatan blur. Turunkan kalau terasa berat di perangkat lemah. */
  blur?: string;
}

export function AuroraGlow({
  className = "",
  intensity = 1,
  blur = "80px",
}: AuroraGlowProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      style={{ opacity: intensity }}
    >
      <div
        className="absolute inset-0"
        style={{
          filter: `blur(${blur})`,
          maskImage: EDGE_MASK,
          WebkitMaskImage: EDGE_MASK,
        }}
      >
        {BLOBS.map((blob, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: blob.size,
              height: blob.size,
              left: blob.left,
              top: blob.top,
              background: `radial-gradient(circle at 50% 50%, ${blob.color} 0%, transparent 70%)`,
              willChange: "transform",
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [0, blob.drift.x, 0],
                    y: [0, blob.drift.y, 0],
                    scale: [1, 1.12, 1],
                  }
            }
            transition={{
              duration: blob.duration,
              delay: blob.delay ?? 0,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default AuroraGlow;