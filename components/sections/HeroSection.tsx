"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

/* ==========================================================
   HERO — split screen (panel gelap + potret full-bleed)

   Copy diambil dari lib/i18n.ts (t.hero.*).
   Yang masih hardcode di file ini: tautan sekunder, teks yang
   belum ada di i18n, dan path foto. Nanti tinggal dipindah ke
   site_settings → RPC → mapper → props tanpa ubah markup.

   TINGGI: dipegang oleh masing-masing panel, BUKAN oleh grid.
   - mobile : 1 kolom — panel gelap minimal satu layar penuh
              (min-h), gambar mengalir di bawahnya setinggi
              IMAGE_ROW.
   - desktop: 2 kolom, dua-duanya setinggi viewport dikurangi
              navbar.
   Panel kiri memakai min-h-0 + flex-1 di dalamnya supaya isinya
   tidak pernah meluber keluar area gelap.
   ========================================================== */

/* Breakout dari container max-width di page.tsx.
   Kalau <HeroSection /> nanti kamu taruh DI LUAR container,
   ganti nilai ini jadi "w-full" saja. */
const FULL_BLEED = "relative left-1/2 ml-[-50vw] w-screen";

/* Tinggi navbar fixed (py-2 + logo 32px). */
const NAV_H = 48;

/* Tinggi foto di mobile. Sekarang berdiri sendiri — tidak lagi
   berebut ruang dengan teks, jadi bebas dibesarkan. Mau pakai
   rasio? ganti h-[var(--image-row)] di bawah dengan aspect-[4/3]. */
const IMAGE_ROW = "60svh";

const LINKS = {
  work: "#work-section",
  creativeSpace: "https://layers.to/daffadarakelana4kjg3ll60n5",
};

/* Teks yang belum ada di lib/i18n.ts */
const EXTRA = {
  en: {
    status: "Open for new projects",
    findMe: "Find my Design Collection on",
    creativeSpace: "Layers.to",
    portraitAlt: "Portrait of Daffa Putra Pratama",
  },
  id: {
    status: "Terbuka untuk Projek Baru",
    findMe: "Kunjungi koleksi design di",
    creativeSpace: "Layers.to",
    portraitAlt: "Potret Daffa Putra Pratama",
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
  link: "#FF6A45",
};

/* ----------------------------------------------------------
   Kata yang bergantian. Set false kalau mau judul statis.
---------------------------------------------------------- */
const ENABLE_WORD_CYCLE = true;
const CYCLE_INTERVAL_MS = 2000;

type HeroWordKey = "landingPages" | "webApps" | "mobileApps" | "creativeDesign";

const HERO_WORDS: HeroWordKey[] = [
  "landingPages",
  "webApps",
  "mobileApps",
  "creativeDesign",
];

/* Warna + gambar per kata. Ganti path-nya sesuai aset kamu;
   sementara boleh diarahkan ke file yang sama semua. */
const WORD_CONFIG: Record<HeroWordKey, { color: string; image: string }> = {
  landingPages: { color: "#34D399", image: "/images/landing-pages.png" },
  webApps: { color: "#38BDF8", image: "/images/web-apps.png" },
  mobileApps: { color: "#A78BFA", image: "/images/mobile-apps.png" },
  creativeDesign: {
    color: "#FBBF24",
    image: "/images/creative.png",
  },
};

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
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!ENABLE_WORD_CYCLE || paused) return;
    const id = setInterval(
      () => setActiveIndex((i) => (i + 1) % HERO_WORDS.length),
      CYCLE_INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [paused]);

  const activeWord = HERO_WORDS[activeIndex];

  const wordProps = (word: HeroWordKey) => ({
    onMouseEnter: () => {
      if (!ENABLE_WORD_CYCLE) return;
      setActiveIndex(HERO_WORDS.indexOf(word));
      setPaused(true);
    },
    onMouseLeave: () => setPaused(false),
    className: `cursor-pointer transition-colors duration-300 ${
      ENABLE_WORD_CYCLE && activeWord === word ? "underline" : ""
    }`,
    style: {
      color:
        !ENABLE_WORD_CYCLE || activeWord === word
          ? WORD_CONFIG[word].color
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
          "--image-row": IMAGE_ROW,
        } as React.CSSProperties
      }
    >
      {/* Grid tidak lagi memaksa tinggi — tiap kolom mengatur dirinya. */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* ============================================
            KIRI — pesan utama.
            Mobile: min-h satu layar (boleh memanjang kalau
            teksnya panjang). Desktop: pas satu layar.
        ============================================ */}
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
                <span {...wordProps("mobileApps")}>{t.hero.mobileApps}</span>,{" "}
                {t.hero.and}{" "}
                <span {...wordProps("creativeDesign")}>
                  {t.hero.creativeDesign}
                </span>
                .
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

          {/* Kaki panel — tautan sekunder */}
          <p className="label-2 shrink-0" style={{ color: PANEL.muted }}>
            {x.findMe}{" "}
            <HeroLink href={LINKS.creativeSpace}>{x.creativeSpace}</HeroLink>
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
            aspect-[4/5] lg:aspect-auto lg:h-[calc(100svh-var(--nav-h))]
          "
          style={{ backgroundColor: "var(--background-color-default)" }}
        >
          {HERO_WORDS.map((word) => {
            const isActive = word === activeWord;
            return (
              <img
                key={word}
                src={WORD_CONFIG[word].image}
                alt={isActive ? x.portraitAlt : ""}
                aria-hidden={isActive ? undefined : true}
                fetchPriority={word === HERO_WORDS[0] ? "high" : "low"}
                decoding="async"
                className="absolute inset-0 size-full object-cover object-[50%_20%] transition-opacity duration-500 ease-out"
                style={{ opacity: isActive ? 1 : 0 }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------
   Tautan kecil di kaki panel. Target/rel diisi otomatis
   untuk href eksternal.
---------------------------------------------------------- */
function HeroLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="rounded-xs underline underline-offset-2 transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-current"
      style={{ color: PANEL.link }}
    >
      {children}
    </a>
  );
}