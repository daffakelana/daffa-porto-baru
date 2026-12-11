"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

/* ==========================================================
   PROJECT SECTION — satu proyek = satu panel full-bleed.

   Layout vertikal: blok teks di atas (judul, deskripsi, meta,
   CTA), gambar melebar di bawahnya. Gambar dirender dengan
   tinggi natural (rasio asli file), jadi tinggi panel mengikuti
   tinggi gambar. Tidak ada sticky/stacking — panel mengalir
   normal saat digulir.

   Komponen ini murni presentational: hanya menerima props
   dari mapper (lib/homepage.ts). Tidak tahu Supabase.
   ========================================================== */

const FULL_BLEED = "relative left-1/2 ml-[-50vw] w-screen";

/* Tema panel bergantian per proyek. Sengaja tidak memakai token
   tema global supaya ritme terang–gelapnya tetap sama di light
   & dark mode. Nanti bisa jadi kolom `projects.theme`. */
export const SECTION_THEMES = [
  /* Terang — turunan --background-color-default (#f8f8f8) */
  { bg: "#F8F8F8", text: "#151515", muted: "rgb(21 21 21 / 70%)", hairline: "rgb(21 21 21 / 14%)" },
  /* Gelap — memakai netral dark mode (#151515 / #EEEFE9) */
  { bg: "#151515", text: "#EEEFE9", muted: "rgb(238 239 233 / 70%)", hairline: "rgb(238 239 233 / 16%)" },
  /* Sedang — turunan --divider-color (#D0D1C9) */
  { bg: "#F8F8F8", text: "#151515", muted: "rgb(21 21 21 / 70%)", hairline: "rgb(21 21 21 / 14%)" },
] as const;

const META_LABELS = {
  en: { company: "Company", type: "Type", year: "Year" },
  id: { company: "Perusahaan", type: "Jenis", year: "Tahun" },
} as const;

export interface ProjectSectionProps {
  company: string;
  type: string;
  year: string;
  title: string;
  description: string;
  image?: string;
  role: string | null;
  href?: string;
  linkLabel: string;
  /** Index di dalam list — menentukan tema dan nomor urut. */
  index?: number;
}

export function ProjectSection({
  company,
  type,
  year,
  title,
  description,
  image,
  role,
  href,
  linkLabel,
  index = 0,
}: ProjectSectionProps) {
  const { language } = useLanguage();
  const labels = META_LABELS[language] ?? META_LABELS.en;
  const theme = SECTION_THEMES[index % SECTION_THEMES.length];

  const meta = [
    { label: labels.company, value: company },
    { label: labels.type, value: type },
    { label: labels.year, value: year },
    { label: "Role", value: role },
  ].filter((row) => row.value);

  return (
    <section
      className={FULL_BLEED}
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 py-20 md:gap-14 md:px-10 md:py-28">
        {/* ============ Nomor urut + garis ============ */}
        <div className="flex items-center gap-4">
          <span className="label-1 tabular-nums" style={{ color: theme.muted }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1"
            style={{ backgroundColor: theme.hairline }}
          />
        </div>

        {/* ============ Judul + deskripsi ============ */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className="display-1 text-balance lg:col-span-7">
            {href ? (
              <Link
                href={href}
                className="transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{ outlineColor: theme.text }}
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>

          <p
            className="body-1 max-w-[46ch] text-pretty lg:col-span-5"
            style={{ color: theme.muted }}
          >
            {description}
          </p>
        </div>

        {/* ============ Meta + CTA — pita horizontal ============ */}
        <div
          className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t pt-5"
          style={{ borderColor: theme.hairline }}
        >
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {meta.map((row) => (
              <div key={row.label} className="flex flex-col gap-0.5">
                <dt className="label-2" style={{ color: theme.muted }}>
                  {row.label}
                </dt>
                <dd className="label-1">{row.value}</dd>
              </div>
            ))}
          </dl>

          {href && (
            <Link
              href={href}
              className="label-1 group inline-flex w-fit items-center gap-1.5 border-b pb-1 transition-opacity hover:opacity-70"
              style={{ borderColor: theme.hairline }}
            >
              {linkLabel}
              <ArrowUpRight
                size={20}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>

        {/* ============ Gambar — di bawah, tinggi mengikuti rasio asli ============ */}
        {image && (
          <ProjectImage
            src={image}
            alt={title}
            href={href}
            className=""
          />
        )}
      </div>
    </section>
  );
}

function ProjectImage({
  src,
  alt,
  href,
  className,
}: {
  src: string;
  alt: string;
  href?: string;
  className: string;
}) {
  const img = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  );

  if (!href) {
    return <div className={`overflow-hidden ${className}`}>{img}</div>;
  }

  return (
    <Link
      href={href}
      aria-label={alt}
      tabIndex={-1}
      className={`group block overflow-hidden ${className}`}
    >
      {img}
    </Link>
  );
}

export default ProjectSection;
