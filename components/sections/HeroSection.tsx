"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

/* ==========================================================
   HERO — split screen (panel gelap + potret full-bleed)

   Copy diambil dari lib/i18n.ts (t.hero.*).

   Di desktop, tinggi baris grid mengikuti panel teks. Di mobile,
   gambar berada di bawah teks dengan rasio 4:5.
   ========================================================== */

/* Breakout dari container max-width di page.tsx.
   Kalau <HeroSection /> nanti kamu taruh DI LUAR container,
   ganti nilai ini jadi "w-full" saja. */
const FULL_BLEED = "relative left-1/2 ml-[-50vw] w-screen";

/* Tinggi navbar fixed (py-2 + logo 32px). */
const NAV_H = 48;

/* Teks yang belum ada di lib/i18n.ts */
const EXTRA = {
  en: {
    status: "Open for new projects",
  },
  id: {
    status: "Terbuka untuk Projek Baru",
  },
} as const;

/* Panel kiri sengaja tetap gelap di kedua tema (seperti referensi),
   jadi warnanya token lokal—bukan var tema global. */
const PANEL = {
  bg: "#101011",
  text: "#F4F4F3",
  /** Abu judul — sedikit lebih terang dari body. */
  dim: "#AFAFAD",
  muted: "#8C8C8A",
  hairline: "rgba(255,255,255,0.14)",
  dot: "#4ADE80",
};

/* ----------------------------------------------------------
   Kata yang bergantian. Set false kalau mau judul statis.
---------------------------------------------------------- */
const ENABLE_WORD_CYCLE = true;
const WORD_COLORS = {
  landingPages: "#34D399",
  webApps: "#38BDF8",
  mobileApps: "#A78BFA",
};

type HeroWordKey = keyof typeof WORD_COLORS;

const HERO_SLIDES: { word: HeroWordKey; image: string; project?: string; durationMs: number }[] = [
  {
    word: "landingPages", image: "/images/landing-business-ambassador.png",
    project: "Business Ambassador Champion", durationMs: 2500,
  },
  {
    word: "landingPages", image: "/images/landing-infind.png",
    project: "InFind", durationMs: 2500,
  },
  { word: "webApps", image: "/images/web-apps.png", durationMs: 2000 },
  { word: "mobileApps", image: "/images/mobile-apps.png", durationMs: 2000 },
];

const scrollToWork = () => {
  const el = document.getElementById("work-section");
  if (!el) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  el.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
};

export function HeroSection() {
  const { language, t } = useLanguage();
  const x = EXTRA[language] ?? EXTRA.en;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredWord, setHoveredWord] = useState<HeroWordKey | null>(null);
  const activeSlide = HERO_SLIDES[activeIndex];
  const activeWord = activeSlide.word;

  useEffect(() => {
    if (!ENABLE_WORD_CYCLE) return;
    let next = (activeIndex + 1) % HERO_SLIDES.length;
    if (hoveredWord && HERO_SLIDES[next].word !== hoveredWord) {
      next = HERO_SLIDES.findIndex(slide => slide.word === hoveredWord);
    }
    if (next === activeIndex) return;

    const timer = window.setTimeout(() => setActiveIndex(next), activeSlide.durationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeSlide.durationMs, hoveredWord]);

  const wordProps = (word: HeroWordKey) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (!ENABLE_WORD_CYCLE || event.pointerType === "touch") return;
      if (activeWord !== word) setActiveIndex(HERO_SLIDES.findIndex(slide => slide.word === word));
      setHoveredWord(word);
    },
    onPointerLeave: () => setHoveredWord(null),
    className: `cursor-pointer transition-colors duration-300 motion-reduce:transition-none ${
      ENABLE_WORD_CYCLE && activeWord === word ? "underline" : ""
    }`,
    style: {
      color:
        !ENABLE_WORD_CYCLE || activeWord === word
          ? WORD_COLORS[word]
          : PANEL.dim,
      textUnderlineOffset: "0.12em",
      textDecorationThickness: "0.05em",
    } as React.CSSProperties,
  });

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className={`${FULL_BLEED} overflow-hidden`}
      style={
        {
          marginTop: NAV_H,
          "--nav-h": `${NAV_H}px`,
        } as React.CSSProperties
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div
            className="
              order-1 flex min-h-[calc(100svh-var(--nav-h))] flex-col gap-5
              px-5 py-6 sm:px-8 md:px-12
              lg:gap-8 lg:px-10 lg:py-12
              xl:gap-10 xl:px-16 xl:py-14
            "
            style={{ backgroundColor: PANEL.bg, color: PANEL.text }}
        >
          {/* Status ketersediaan + peran */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <p
              className="label-3 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: `1px solid ${PANEL.hairline}`,
                color: PANEL.text,
              }}
            >
              <span className="relative grid size-2 place-items-center">
                <span
                  aria-hidden="true"
                  className="absolute inline-flex size-2 rounded-full opacity-60 motion-safe:animate-ping"
                  style={{ backgroundColor: PANEL.dot }}
                />
                <span
                  className="relative size-2 rounded-full"
                  style={{ backgroundColor: PANEL.dot }}
                />
              </span>
              {x.status}
            </p>

            <p
              className="label-2 inline-flex w-fit items-center gap-2 rounded-full py-1.5"
              style={{ color: PANEL.muted }}
            >
              {/* {t.hero.badge} */}
              {/* <img src="/images/indonesia.svg" alt="" className="h-3.5 w-auto" /> */}
            </p>
          </div>

          {/* Judul + subjudul + CTA */}
          <div className="flex min-h-0 flex-1 flex-col justify-center gap-5 lg:gap-8">
            <div className="flex flex-col gap-4 lg:gap-5">
             <h1
                id="hero-heading"
                className="
                  max-w-[16ch] text-pretty font-normal
                  text-[clamp(2rem,8.5vw,2.75rem)]
                  leading-[1.08] tracking-[-0.03em]
                  lg:max-w-[18ch] lg:text-[clamp(1.875rem,2.9vw,3rem)]
                  lg:leading-[1.12] lg:tracking-[-0.04em]
                  xl:max-w-[20ch]
                "
                style={{ color: PANEL.dim }}
              >
                {t.hero.headingIntro}{" "}
                <span {...wordProps("landingPages")}>{t.hero.landingPages}</span>
                , <span {...wordProps("webApps")}>{t.hero.webApps}</span>,{" "}
                {t.hero.and}{" "}
                <span {...wordProps("mobileApps")}>{t.hero.mobileApps}</span>.
              </h1>

              <p
                  className="body-1 max-w-[46ch] text-pretty max-sm:text-[1.0625rem]"
                  style={{ color: PANEL.muted }}
                >
              {t.hero.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToWork}
              className="
                label-2 inline-flex w-fit items-center justify-center rounded-full
                px-6 py-3 transition-transform duration-200
                hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3
                lg:px-7 lg:py-4
              "
              style={{
                backgroundColor: PANEL.text,
                color: PANEL.bg,
                outlineColor: PANEL.text,
              }}
            >
              {t.hero.cta}
            </button>
          </div>

          <p className="label-2 shrink-0" style={{ color: PANEL.muted }}>
            © 2026 Daffa Putra Pratama
          </p>
        </div>

        {/* ============================================
            KANAN — gambar, mengikuti kata yang aktif.
            Semua layer dirender sekaligus lalu di-crossfade,
            jadi tidak ada kedipan saat gambar berganti.
        ============================================ */}
        <div
          className="
            order-2 relative w-full overflow-hidden
            aspect-[4/5] lg:aspect-auto
          "
          style={{ backgroundColor: "var(--background-color-default)" }}
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const category = t.hero[slide.word];
            return (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.project ? `${slide.project} — ${category}` : category}
                aria-hidden={isActive ? undefined : true}
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-[50%_20%] transition-opacity duration-500 ease-out motion-reduce:transition-none ${isActive ? "opacity-100" : "opacity-0"}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

