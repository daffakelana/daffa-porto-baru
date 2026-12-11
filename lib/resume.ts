import type { Language } from "@/lib/i18n";

export type Localized = Record<Language, string>;
export const pick = (value: Localized, language: Language) => value[language];

export interface ResumeEntry {
  id: string;
  title: string | Localized;
  role: Localized;
  period?: Localized;
  bullets?: (Localized & { href?: string })[];
}

export interface ResumeSection {
  id: string;
  title: Localized;
  entries: ResumeEntry[];
}

export const RESUME_FILE = {
  href: "/files/resume-daffa.pdf",
  filename: "Daffa-Putra-Pratama-UI-Engineer.pdf",
};

export const RESUME_LABELS = {
  download: { en: "Download Resume", id: "Unduh Resume" },
  updated: { en: "Updated December 2026", id: "Diperbarui Desember 2026" },
  skills: { en: "Skills", id: "Keahlian" },
} satisfies Record<string, Localized>;

export const RESUME_PROFILE = {
  name: "Daffa Putra Pratama",
  headline: "UI Engineer",
  location: "Bandung, Indonesia",
  summary: {
    en: "I started in UI/UX and have spent more than three years designing and building interfaces. I work with React.js, Next.js, Tailwind CSS, and Node.js. I’ve shipped six product websites and four design systems. I use Claude Code and Codex to prototype ideas, and I’m currently learning the fundamentals of Web3.",
    id: "Saya memulai karier di UI/UX dan sudah lebih dari tiga tahun merancang serta membangun antarmuka. Saya menggunakan React.js, Next.js, Tailwind CSS, dan Node.js. Saya telah merilis enam situs produk dan empat design system. Saya memakai Claude Code dan Codex untuk mencoba ide lewat prototipe, dan sekarang sedang mempelajari dasar-dasar Web3.",
  },
  email: "daffaerpan@gmail.com",
  phone: "+62 851-5684-1720",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/daffa-putra-p-7976b2283" },
  ],
};

export const RESUME_SKILLS = [
  {
    title: { en: "UI engineering", id: "UI engineering" },
    detail: {
      en: "React.js, Next.js, Tailwind CSS, server-side rendering (SSR), light and dark themes, component architecture, responsive design.",
      id: "React.js, Next.js, Tailwind CSS, server-side rendering (SSR), tema terang dan gelap, arsitektur komponen, desain responsif.",
    },
  },
  {
    title: { en: "Design", id: "Desain" },
    detail: {
      en: "Figma, design systems, prototyping, user research, usability testing.",
      id: "Figma, design system, pembuatan prototipe, riset pengguna, pengujian kebergunaan.",
    },
  },
  {
    title: { en: "Backend & data", id: "Backend & data" },
    detail: { en: "Node.js, Supabase.", id: "Node.js, Supabase." },
  },
  {
    title: { en: "AI-assisted development", id: "Pengembangan dengan bantuan AI" },
    detail: { en: "Claude Code, Codex, Figma AI design agent.", id: "Claude Code, Codex, agen desain Figma AI." },
  },
];

export const RESUME_SECTIONS: ResumeSection[] = [
  {
    id: "work-experience",
    title: { en: "Work Experience", id: "Pengalaman Kerja" },
    entries: [
      {
        id: "opticore",
        title: "Opticore",
        role: { en: "UI/UX Designer & UI Engineer", id: "Desainer UI/UX & UI Engineer" },
        period: { en: "Oct 2025 – Present", id: "Okt 2025 – Sekarang" },
        bullets: [
          {
            en: "Built three design systems for Opticore’s apps, with more than 100 components in total and support for light and dark themes.",
            id: "Membangun tiga design system untuk aplikasi Opticore, dengan total lebih dari 100 komponen dan dukungan tema terang dan gelap.",
          },
          {
            en: "Built interactive prototypes with Figma AI, Claude Code, and Codex, then implemented the components in React.",
            id: "Membuat prototipe interaktif dengan Figma AI, Claude Code, dan Codex, lalu mengimplementasikan komponennya di React.",
          },
          {
            en: "Translated product requirements into layouts for a fleet management platform.",
            id: "Menerjemahkan kebutuhan produk menjadi rancangan antarmuka untuk platform pengelolaan armada.",
          },
          {
            en: "Designed graphics for product promotions and app marketing.",
            id: "Merancang aset grafis untuk promosi produk dan pemasaran aplikasi.",
          },
        ],
      },
      {
        id: "bengkel-aplikasi-nusantara",
        title: "PT Bengkel Aplikasi Nusantara",
        role: { en: "UI/UX Designer & Junior Frontend Developer", id: "Desainer UI/UX & Junior Frontend Developer" },
        period: { en: "May 2023 – Sep 2025", id: "Mei 2023 – Sep 2025" },
        bullets: [
          {
            en: "Shipped six product websites, including company profiles, using React.js, Tailwind CSS, and Node.js. Built four design systems for web and mobile products.",
            id: "Merilis enam situs produk, termasuk situs profil perusahaan, menggunakan React.js, Tailwind CSS, dan Node.js. Membangun empat design system untuk produk web dan mobile.",
          },
          {
            en: "Implemented server-side rendering in a React app to improve page load times and search visibility.",
            id: "Menerapkan server-side rendering pada aplikasi React untuk mempercepat pemuatan halaman dan meningkatkan visibilitas di mesin pencari.",
          },
          {
            en: "Built and maintained the frontend and parts of the backend for the company’s web portal.",
            id: "Membangun dan memelihara frontend serta sebagian backend portal web perusahaan.",
          },
          {
            en: "Helped the team improve its application development process.",
            id: "Membantu tim memperbaiki proses pengembangan aplikasi.",
          },
        ],
      },
      {
        id: "kroma",
        title: "Kroma",
        role: { en: "UI Engineer & Frontend Developer", id: "UI Engineer & Frontend Developer" },
        period: { en: "Sep 2025 – Present", id: "Sep 2025 – Sekarang" },
        bullets: [
          {
            en: "Designed and built three client websites in a team of up to five, using Codex and Claude Code during development.",
            id: "Merancang dan membangun tiga situs klien dalam tim beranggotakan hingga lima orang, dengan bantuan Codex dan Claude Code.",
          },
          {
            en: "Soulframe — a company profile for a photography and videography production house in Bandung.",
            id: "Soulframe — situs profil rumah produksi fotografi dan videografi di Bandung.",
            href: "https://soulframe-ph.vercel.app/",
          },
          {
            en: "PIPIW Production — a company profile for a photography and videography team.",
            id: "PIPIW Production — situs profil tim fotografi dan videografi.",
            href: "https://pipiw-web-first.netlify.app/",
          },
          {
            en: "Business Ambassador — a university business competition website built with the Business Education study program.",
            id: "Business Ambassador — situs kompetisi bisnis kampus yang dibangun bersama Program Studi Pendidikan Bisnis.",
            href: "https://ambassador-be.vercel.app/",
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    title: { en: "Projects", id: "Proyek" },
    entries: [
      {
        id: "portfolio",
        title: { en: "Personal Portfolio Website", id: "Situs Portofolio Pribadi" },
        role: { en: "Next.js, originally backed by Supabase", id: "Next.js, awalnya menggunakan Supabase" },
        bullets: [
          {
            en: "I use this portfolio to share my design and development projects and publish case studies.",
            id: "Saya menggunakan portofolio ini untuk membagikan proyek desain dan pengembangan serta menerbitkan studi kasus.",
            href: "/",
          },
        ],
      },
    ],
  },
  {
    id: "leadership",
    title: { en: "Leadership", id: "Kepemimpinan" },
    entries: [
      {
        id: "commit",
        title: "Commit Bandung",
        role: { en: "Founder", id: "Pendiri" },
        period: { en: "2022 – 2025", id: "2022 – 2025" },
        bullets: [
          {
            en: "Founded a peer learning community of around 40 students interested in programming and design.",
            id: "Mendirikan komunitas belajar bersama yang beranggotakan sekitar 40 pelajar di bidang pemrograman dan desain.",
          },
          {
            en: "Taught UI/UX fundamentals through hands-on practice and guided members through a real design project from start to finish.",
            id: "Mengajarkan dasar-dasar UI/UX melalui praktik langsung dan mendampingi anggota menyelesaikan proyek desain dari awal hingga akhir.",
          },
          {
            en: "Members went on to apply what they learned to their own projects.",
            id: "Para anggota kemudian menerapkan apa yang mereka pelajari pada proyek masing-masing.",
          },
        ],
      },
    ],
  },
  {
    id: "education",
    title: { en: "Education", id: "Pendidikan" },
    entries: [
      {
        id: "upi",
        title: "Universitas Pendidikan Indonesia",
        role: { en: "B.Ed. in Business Education", id: "S1 Pendidikan Bisnis" },
        period: { en: "2025 – Present", id: "2025 – Sekarang" },
      },
      {
        id: "dibimbing",
        title: "Dibimbing UI/UX Bootcamp",
        role: { en: "Six-month intensive program", id: "Program intensif enam bulan" },
        period: { en: "Jan – Jul 2025", id: "Jan – Jul 2025" },
      },
      {
        id: "smkn2",
        title: "SMKN 2 Bandung",
        role: { en: "Software Engineering", id: "Rekayasa Perangkat Lunak" },
        period: { en: "2020 – 2023", id: "2020 – 2023" },
      },
    ],
  },
];
