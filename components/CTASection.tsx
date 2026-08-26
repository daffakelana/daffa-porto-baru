"use client";

import { useLanguage } from "@/components/LanguageProvider";

/* ==========================================================
   CTA SECTION — panel biru + judul dua baris + tombol pil,
   dengan visual dekoratif di sisi kanan.

   Props-driven: semua teks & gambar boleh dioper dari luar.
   Nanti tinggal disambung site_settings → RPC → mapper → props
   tanpa mengubah markup di sini. Selama props kosong, komponen
   memakai fallback lokal (EXTRA) seperti HeroSection.

   Visual kanan masih PLACEHOLDER (grid titik yang digambar
   pakai CSS). Begitu asetnya siap, cukup oper prop `image` —
   placeholder otomatis diganti <img>.
   ========================================================== */

interface CTASectionProps {
  /** Judul. Pakai "\n" untuk memaksa pindah baris. */
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Kalau diisi, menggantikan placeholder titik-titik. */
  image?: string;
  imageAlt?: string;
  className?: string;
}

/* Panel sengaja biru di kedua tema (bukan token tema global),
   sama alasannya dengan panel gelap di HeroSection. */
const PANEL = {
  bg: "#ED4309",
  text: "#FFFFFF",
  buttonBg: "#FFFFFF",
  buttonText: "#101011",
  dot: "rgba(255,255,255,0.92)",
};

/* Teks yang belum ada di lib/i18n.ts */
const EXTRA = {
  en: {
    title: "Have something in mind?\nLet's work together.",
    cta: "Contact Me",
    imageAlt: "",
  },
  id: {
    title: "Kembangkan aplikasimu\ndengan API kelas enterprise",
    cta: "Hubungi sales",
    imageAlt: "",
  },
} as const;

export function CTASection({
  title,
  ctaLabel,
  ctaHref = "mailto:daffaputrapratamaa@gmail.com",
  image,
  imageAlt,
  className,
}: CTASectionProps) {
  const { language } = useLanguage();
  const x = EXTRA[language] ?? EXTRA.en;

  const heading = title ?? x.title;
  const label = ctaLabel ?? x.cta;
  const isExternal = ctaHref.startsWith("http");

  return (
    <section
      aria-labelledby="cta-heading"
      className={`relative w-full overflow-hidden${className ?? ""}`}
      style={{ backgroundColor: PANEL.bg }}
    >
      {/* ============================================
          VISUAL — full-bleed ke tepi kanan, di belakang teks.
          Di mobile diturunkan opasitasnya supaya judul tetap
          terbaca; di desktop tampil penuh di paruh kanan.
      ============================================ */}
      <div
        aria-hidden={image ? undefined : true}
        className="pointer-events-none absolute inset-y-0 right-0 w-[70%] opacity-45 sm:w-[62%] sm:opacity-100"
      >
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? x.imageAlt}
            decoding="async"
            className="size-full object-cover object-left"
          />
        ) : (
          <div
            className="size-full"
            style={{
              backgroundImage: `radial-gradient(circle, ${PANEL.dot} 1.7px, transparent 1.9px)`,
              backgroundSize: "13px 13px",
              /* Masker organik supaya pola titik tidak terbaca
                 sebagai kotak — sekadar penanda posisi aset. */
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 92% at 62% 58%, #000 38%, transparent 76%)",
              maskImage:
                "radial-gradient(ellipse 78% 92% at 62% 58%, #000 38%, transparent 76%)",
            }}
          />
        )}
      </div>

      {/* ============================================
          KONTEN — judul + tombol, ditahan di paruh kiri.
      ============================================ */}
      <div className="relative flex flex-col gap-10 px-6 py-10  sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <h2
          id="cta-heading"
          className="
            whitespace-pre-line text-balance font-semibold
            text-[clamp(1.5rem,4.4vw,1.75rem)]
            leading-[1.15] tracking-[-0.02em]
            lg:text-[clamp(1.625rem,2.2vw,2.125rem)]
          "
          style={{ color: PANEL.text }}
        >
          {heading}
        </h2>

        <a
          href={ctaHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="
            label-3 inline-flex w-fit items-center justify-center rounded-full
            px-5 py-2.5 transition-transform duration-200
            hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3
          "
          style={{
            backgroundColor: PANEL.buttonBg,
            color: PANEL.buttonText,
            outlineColor: PANEL.buttonBg,
          }}
        >
          {label}
        </a>
      </div>
    </section>
  );
}