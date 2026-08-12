"use client";

// Halaman resume — data statis dari `lib/resume.ts`.
// Komponen ini tidak tahu dari mana datanya berasal (hardcode atau nanti API),
// jadi kalau resume dipindah ke CMS cukup ganti sumber di level page.

import { Download, Mail, Phone } from "lucide-react";

import { Button } from "@/components/Button";
import { useLanguage } from "@/components/LanguageProvider";
import {
  pick,
  RESUME_FILE,
  RESUME_LABELS,
  RESUME_PROFILE,
  RESUME_SECTIONS,
  type ResumeEntry,
  type ResumeSection,
} from "@/lib/resume";
import type { Language } from "@/lib/i18n";

// ======================================================
//  PARTIALS
// ======================================================

function Divider() {
  return (
    <svg aria-hidden="true" className="w-full" height="2">
      <line
        x1="0"
        y1="1"
        x2="100%"
        y2="1"
        stroke="var(--divider-color)"
        strokeWidth="1"
      />
    </svg>
  );
}

function Entry({
  entry,
  language,
}: {
  entry: ResumeEntry;
  language: Language;
}) {
  return (
    <article className="flex flex-col gap-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="headline-2 text-[var(--text-color-default)]">
          {entry.organization}
        </h3>
        <span className="label-3 shrink-0 text-[var(--text-color-tertiary)]">
          {pick(entry.period, language)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="label-2 text-[var(--primary-base)]">
          {pick(entry.role, language)}
        </span>
        {entry.location && (
          <>
            <span className="label-3 text-[var(--text-color-tertiary)]">•</span>
            <span className="label-3 text-[var(--text-color-tertiary)]">
              {entry.location}
            </span>
          </>
        )}
      </div>

      {entry.bullets && entry.bullets.length > 0 && (
        <ul className="flex flex-col gap-2">
          {entry.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[9px] size-[3px] shrink-0 rounded-full bg-[var(--text-color-tertiary)]"
              />
              <span className="body-2 text-[var(--text-color-secondary)]">
                {pick(bullet, language)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function Section({
  section,
  language,
}: {
  section: ResumeSection;
  language: Language;
}) {
  return (
    <section id={section.id} className="flex flex-col gap-6 scroll-mt-28">
      <h2 className="headline-2-5 text-[var(--text-color-tertiary)]">
        {pick(section.title, language)}
      </h2>
      <div className="flex flex-col gap-8">
        {section.entries.map((entry) => (
          <Entry key={entry.id} entry={entry} language={language} />
        ))}
      </div>
    </section>
  );
}

// ======================================================
//  COMPONENT
// ======================================================

export function ResumeView() {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen w-full bg-(--background-color-white) pt-[92px] pb-16 md:pt-[104px] md:pb-24">
      <div className="container mx-auto flex max-w-[720px] flex-col gap-12 px-4">
        {/* Header */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="display-2 text-[var(--text-color-default)]">
              {RESUME_PROFILE.name}
            </h1>
            <p className="body-1 text-[var(--text-color-secondary)]">
              {pick(RESUME_PROFILE.summary, language)}
            </p>
          </div>

          {/* Kontak */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${RESUME_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 label-3 text-[var(--text-color-default)] transition-colors hover:text-[var(--primary-base)]"
            >
              <Mail size={14} color="var(--primary-base)" />
              {RESUME_PROFILE.email}
            </a>
            <a
              href={`tel:${RESUME_PROFILE.phone}`}
              className="inline-flex items-center gap-1.5 label-3 text-[var(--text-color-default)] transition-colors hover:text-[var(--primary-base)]"
            >
              <Phone size={14} color="var(--primary-base)" />
              {RESUME_PROFILE.phone}
            </a>
            {RESUME_PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label-3 text-[var(--text-color-default)] underline underline-offset-4 transition-colors hover:text-[var(--primary-base)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Download */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_FILE.href}
              download={RESUME_FILE.filename}
              className="w-fit"
            >
              <Button rightIcon={Download}>
                {pick(RESUME_LABELS.download, language)}
              </Button>
            </a>
            <span className="label-3 text-[var(--text-color-tertiary)]">
              PDF · {pick(RESUME_LABELS.updated, language)}
            </span>
          </div>
        </header>

        <Divider />

        {/* Sections */}
        <div className="flex flex-col gap-12">
          {RESUME_SECTIONS.map((section) => (
            <Section key={section.id} section={section} language={language} />
          ))}
        </div>
      </div>
    </main>
  );
}