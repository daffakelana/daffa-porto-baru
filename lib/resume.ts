// Sumber data resume — HARDCODE (tidak lewat Supabase).
//
// Bentuk datanya sengaja dibuat menyerupai response API (punya varian en/id,
// section → entries → bullets). Jadi kalau suatu saat resume mau ikut masuk ke
// CMS, cukup bikin RPC + mapper yang menghasilkan bentuk yang sama, dan
// komponen `ResumeView` tidak perlu diubah sama sekali.

import type { Language } from "@/lib/i18n";

// ======================================================
//  TYPES
// ======================================================

export type Localized = Record<Language, string>;

export interface ResumeLink {
  label: string;
  href: string;
}

export interface ResumeEntry {
  id: string;
  /** Nama institusi / perusahaan / komunitas. */
  organization: string;
  location?: string;
  role: Localized;
  period: Localized;
  bullets?: Localized[];
}

export interface ResumeSection {
  id: string;
  title: Localized;
  entries: ResumeEntry[];
}

export interface ResumeProfile {
  name: string;
  headline: Localized;
  summary: Localized;
  email: string;
  phone: string;
  links: ResumeLink[];
}

/** Ambil teks sesuai bahasa aktif. */
export const pick = (value: Localized, language: Language) => value[language];

// ======================================================
//  FILE (taruh PDF-nya di `public/files/`)
// ======================================================

export const RESUME_FILE = {
  href: "/files/resume-daffa.pdf",
  /** Nama file saat diunduh user. */
  filename: "Daffa-Putra-Pratama-Resume.pdf",
};

// ======================================================
//  LABEL UI KHUSUS HALAMAN INI
// ======================================================

export const RESUME_LABELS = {
  download: { en: "Download Resume", id: "Unduh Resume" },
  updated: { en: "Updated August 2026", id: "Diperbarui Agustus 2026" },
} satisfies Record<string, Localized>;

// ======================================================
//  PROFILE
// ======================================================

export const RESUME_PROFILE: ResumeProfile = {
  name: "Daffa Putra Pratama",
  headline: {
    en: "UI/UX Designer who also codes",
    id: "Desainer UI/UX yang juga ngoding",
  },
  summary: {
    en: "UI/UX designer who also codes. I work in UI/UX full-time and picked up frontend development to understand the engineering side of what I design. Along the way I founded Commit, a peer learning community of ~40 students, because I never had a place to ask questions when I started and didn't want others to feel that stuck.",
    id: "Desainer UI/UX yang juga menulis kode. Saya bekerja penuh waktu di UI/UX dan mempelajari frontend development untuk memahami sisi teknis dari apa yang saya rancang. Di tengah jalan saya mendirikan Commit, komunitas belajar bersama beranggotakan ~40 pelajar, karena dulu saya tidak punya tempat bertanya saat baru memulai dan tidak ingin orang lain merasa sebuntu itu.",
  },
  email: "daffaerpan@gmail.com",
  phone: "085156841720",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/daffa-putra-pratama-7976b2283",
    },
    {
      label: "Medium",
      href: "https://medium.com/@daffaputrapratamaa",
    },
  ],
};

// ======================================================
//  SECTIONS
//  Urutan array = urutan tampil di halaman. Tinggal tukar
//  posisinya kalau mau Work Experience tampil paling atas.
// ======================================================

export const RESUME_SECTIONS: ResumeSection[] = [
  {
    id: "education",
    title: { en: "Education", id: "Pendidikan" },
    entries: [
      {
        id: "upi",
        organization: "Universitas Pendidikan Indonesia",
        location: "Jl. Dr. Setiabudhi",
        role: {
          en: "Undergraduate, Business Education",
          id: "S1 Pendidikan Bisnis",
        },
        period: { en: "2025 - Present", id: "2025 - Sekarang" },
        bullets: [
          {
            en: "Pursuing a business background to understand the product I design from a more holistic, commercial angle — not just how it looks and works, but why it matters to the business.",
            id: "Mengambil latar belakang bisnis untuk memahami produk yang saya rancang dari sudut pandang yang lebih menyeluruh dan komersial — bukan hanya soal tampilan dan cara kerjanya, tapi kenapa itu penting bagi bisnis.",
          },
        ],
      },
      {
        id: "dibimbing",
        organization: "Dibimbing UI/UX Bootcamp",
        location: "Online",
        role: {
          en: "Six-month intensive bootcamp",
          id: "Bootcamp intensif enam bulan",
        },
        period: { en: "Jan 2025 - Jul 2025", id: "Jan 2025 - Jul 2025" },
        bullets: [
          {
            en: "Worked through a full UX project end to end — from defining the problem to delivering a high-fidelity prototype.",
            id: "Mengerjakan satu proyek UX secara menyeluruh — dari mendefinisikan masalah sampai menghasilkan prototipe high-fidelity.",
          },
          {
            en: "Conducted in-depth user research to precisely define and understand core user problems, driving data-informed decisions.",
            id: "Melakukan riset pengguna mendalam untuk mendefinisikan masalah inti pengguna secara tepat, sehingga keputusan desain berbasis data.",
          },
          {
            en: "Designed and prototyped the solution, then tested the flows with users.",
            id: "Merancang dan memprototipekan solusi, lalu menguji alurnya bersama pengguna.",
          },
        ],
      },
      {
        id: "smkn2",
        organization: "SMKN 2 Bandung",
        location: "Jl. Ciliwung No.4",
        role: {
          en: "Vocational High School, Rekayasa Perangkat Lunak",
          id: "SMK jurusan Rekayasa Perangkat Lunak",
        },
        period: { en: "2020 - 2023", id: "2020 - 2023" },
      },
    ],
  },
  {
    id: "leadership",
    title: { en: "Leadership", id: "Kepemimpinan" },
    entries: [
      {
        id: "commit",
        organization: "Commit Bandung",
        role: { en: "Founder & Lead", id: "Pendiri & Ketua" },
        period: { en: "2022 - Present", id: "2022 - Sekarang" },
        bullets: [
          {
            en: "Founded and grew a peer learning community of ~40 students in programming and design.",
            id: "Mendirikan dan menumbuhkan komunitas belajar bersama beranggotakan ~40 pelajar di bidang pemrograman dan desain.",
          },
          {
            en: "Taught UI/UX design to members — from fundamentals to hands-on practice.",
            id: "Mengajarkan desain UI/UX ke anggota — dari dasar sampai praktik langsung.",
          },
          {
            en: "Guided the community through a real design project, leading the process end to end.",
            id: "Memandu komunitas menjalankan proyek desain nyata, memimpin prosesnya dari awal sampai akhir.",
          },
          {
            en: "Several members went on to apply what they learned directly in their own jobs — the kind of practical, transferable skill the community was built for.",
            id: "Beberapa anggota langsung menerapkan apa yang mereka pelajari di pekerjaan masing-masing — keterampilan praktis yang memang jadi tujuan komunitas ini dibangun.",
          },
        ],
      },
    ],
  },
  {
    id: "work-experience",
    title: { en: "Work Experience", id: "Pengalaman Kerja" },
    entries: [
      {
        id: "opticore",
        organization: "Opticore",
        location: "Jl. Tubagus Ismail II No.2",
        role: {
          en: "UI/UX Designer & Graphic Designer",
          id: "Desainer UI/UX & Desainer Grafis",
        },
        period: { en: "Oct 2025 - Present", id: "Okt 2025 - Sekarang" },
        bullets: [
          {
            en: "Built a light/dark dual-theme design system to keep the product visually consistent as it grows.",
            id: "Membangun design system dua tema (terang/gelap) agar produk tetap konsisten secara visual seiring pertumbuhannya.",
          },
          {
            en: "Turned product requirements into clean, usable layouts — focused on making things clear, not just pretty.",
            id: "Menerjemahkan kebutuhan produk menjadi layout yang rapi dan mudah dipakai — fokus pada kejelasan, bukan sekadar tampilan.",
          },
          {
            en: "Designed graphic assets for product promotion and app marketing.",
            id: "Merancang aset grafis untuk promosi produk dan pemasaran aplikasi.",
          },
        ],
      },
      {
        id: "bengkel-aplikasi-nusantara",
        organization: "PT Bengkel Aplikasi Nusantara",
        location: "Jl. Cibodas Raya, Mutiara Antapani",
        role: {
          en: "UI/UX Designer & Junior Frontend Developer",
          id: "Desainer UI/UX & Junior Frontend Developer",
        },
        period: { en: "May 2023 - Sep 2025", id: "Mei 2023 - Sep 2025" },
        bullets: [
          {
            en: "Built and maintained the frontend (and some backend) of a company web portal.",
            id: "Membangun dan memelihara frontend (serta sebagian backend) portal web perusahaan.",
          },
          {
            en: "Implemented Server-Side Rendering (SSR) in a React.js application to improve SEO and initial render time.",
            id: "Menerapkan Server-Side Rendering (SSR) di aplikasi React.js untuk meningkatkan SEO dan waktu render awal.",
          },
          {
            en: "Shipped 6 product websites and 4 design systems for the company's web and mobile products.",
            id: "Merilis 6 website produk dan 4 design system untuk produk web dan mobile perusahaan.",
          },
          {
            en: "Helped redesign how the team ran its app-development process.",
            id: "Membantu merancang ulang cara tim menjalankan proses pengembangan aplikasi.",
          },
        ],
      },
    ],
  },
];