"use client";

import { useMemo } from "react";

import { ProjectSection } from "@/components/ProjectSection";
import { useLanguage } from "@/components/LanguageProvider";
import { mapProjectCards } from "@/lib/homepage";
import type { HomepageResponse } from "@/lib/types/homepage";

interface FeaturedWorkProps {
  data: HomepageResponse;
}

/* Pembuka section. Kandidat berikutnya untuk dipindah ke
   collections.headline_en/id + description_en/id → RPC → mapper,
   supaya bisa beda per koleksi (/education, /saas, dll). */
const INTRO = {
  en: {
    headline:
      "Hai there 👋, I’m Daffa, UI Engineer and Frontend Developer with 3+ years of experience based on Indonesia, ready to help you design and build digital products.",
    body: "I work end to end—from the first wireframe to the interface that ships—mostly on web apps, dashboards, and landing pages. Here’s my selection work.",
  },
  id: {
    headline:
      "Saya UI Enginner sekaligus Frontend Developer dengan pengalaman 3+ tahun, siap membantu kamu merancang dan membangun produk digital.",
    body: "Saya mengerjakannya dari ujung ke ujung—dari wireframe pertama sampai antarmuka yang siap rilis—terutama untuk aplikasi web, dashboard, dan landing page. Berikut sebagian di antaranya.",
  },
} as const;

export function FeaturedWork({ data }: FeaturedWorkProps) {
  const { language } = useLanguage();

  const cards = useMemo(() => mapProjectCards(data, language), [data, language]);
  const intro = INTRO[language] ?? INTRO.en;

  if (cards.length === 0) return null;

  return (
    <section className="w-full">
      {/* Pembuka */}
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-2 py-20 md:px-10 md:py-32">
        <h2 className="display-1 max-w-[900px] text-balance">
          {intro.headline}
        </h2>
        <p className="display-1 max-w-[62ch] text-pretty text-[var(--text-color-secondary)]">
          {intro.body} 👇
        </p>
      </div>

      {/* Daftar proyek — mengalir normal, tanpa stacking */}
      <div id="work-section">
        {cards.map((card, index) => (
          <ProjectSection
            key={card.id}
            index={index}
            company={card.company}
            type={card.type}
            year={card.year}
            title={card.title}
            description={card.description}
            image={card.image}
            role={card.role}
            href={card.href}
            linkLabel={card.linkLabel}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedWork;
