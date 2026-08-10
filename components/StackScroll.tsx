"use client";

// Section yang "di-pin": selama section ini melewati layar, halaman
// tidak menggulir konten baru—yang bergerak adalah kartu di dalamnya.
//
// Cara kerja:
//   - Wrapper luar dibuat setinggi (jumlah kartu × 1 layar). Tinggi ini
//     yang jadi "jatah scroll" untuk section.
//   - Anaknya sticky setinggi 1 layar, jadi terlihat diam saat digulir.
//   - Progress scroll wrapper dipetakan ke posisi tiap kartu: kartu
//     berikutnya naik dari bawah menimpa kartu sebelumnya, menyisakan
//     strip setinggi `peek` di atas.
//
// Karena tiap kartu membawa gambarnya sendiri, gambar otomatis berganti
// begitu kartu baru menutupi yang lama.
//
// Murni presentational: tidak tahu isi kartu maupun sumber datanya.

import {
  Children,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/** Tinggi strip tiap kartu yang tetap terlihat saat tertimbun (px). */
export const STACK_PEEK = 56;

/** Tinggi area pin = 1 layar dikurangi navbar. */
const VIEWPORT = "(100vh - var(--navbar-height))";

/** Porsi tiap segmen scroll yang dipakai untuk gerak kartu.
 *  Sisanya jadi jeda baca sebelum kartu berikutnya masuk. */
const TRAVEL = 0.8;

/** Seberapa gelap kartu setelah tertimbun. */
const MAX_DIM = 0.35;

const FULL_BLEED = "relative left-1/2 ml-[-50vw] w-screen";

interface StackScrollProps {
  children: ReactNode;
  /** Tinggi strip yang disisakan tiap kartu. */
  peek?: number;
}

export function StackScroll({ children, peek = STACK_PEEK }: StackScrollProps) {
  const cards = Children.toArray(children);
  const total = cards.length;

  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Spring tipis supaya gerak kartu tidak menempel kaku pada posisi scroll.
  const progress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 44,
    mass: 0.5,
    restDelta: 0.0005,
  });

  const pinned = isDesktop && !reduceMotion && total > 1;

  // Mobile / reduced motion: kartu mengalir normal ke bawah.
  if (!pinned) {
    return (
      <div ref={ref} className={FULL_BLEED}>
        {cards}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={FULL_BLEED}
      style={{ height: `calc(${total} * ${VIEWPORT})` }}
    >
      <div
        className="sticky overflow-hidden"
        style={{ top: "var(--navbar-height)", height: `calc${VIEWPORT}` }}
      >
        {cards.map((card, index) => (
          <StackItem
            key={index}
            index={index}
            total={total}
            peek={peek}
            progress={progress}
          >
            {card}
          </StackItem>
        ))}
      </div>
    </div>
  );
}

// ======================================================
//  SATU KARTU
// ======================================================

interface StackItemProps {
  children: ReactNode;
  index: number;
  total: number;
  peek: number;
  progress: MotionValue<number>;
}

function StackItem({ children, index, total, peek, progress }: StackItemProps) {
  const segment = 1 / (total - 1);

  // Jendela scroll saat kartu ini naik dari bawah.
  const enterStart = (index - 1) * segment;
  const enterEnd = enterStart + segment * TRAVEL;

  // Jendela scroll saat kartu ini mulai tertimbun kartu berikutnya.
  const coverStart = index * segment;
  const coverEnd = coverStart + segment * TRAVEL;

  const y = useTransform(progress, [enterStart, enterEnd], ["100%", "0%"], {
    clamp: true,
  });

  const dim = useTransform(
    progress,
    [coverStart, coverEnd],
    [0, index === total - 1 ? 0 : MAX_DIM],
    { clamp: true },
  );

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0"
      style={{
        top: index * peek,
        zIndex: index + 1,
        y: index === 0 ? 0 : y,
        willChange: "transform",
      }}
    >
      <div className="relative h-full">
        {children}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-2xl md:rounded-t-3xl"
          style={{ opacity: dim, backgroundColor: "#000" }}
        />
      </div>
    </motion.div>
  );
}

// ======================================================
//  HELPER
// ======================================================

const DESKTOP_QUERY = "(min-width: 768px)";

/** Efek pin hanya dipakai di layar lebar. SSR dianggap desktop. */
function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(DESKTOP_QUERY);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );
}

export default StackScroll;