import {
  Search,
  PenTool,
  Palette,
  Code,
  Layers,
  LineChart,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { MetaRow } from "@/components/DetailHeader";
import type { SidebarSection, SidebarLink } from "@/components/DetailSidebar";
import type { Language } from "@/lib/i18n";
import type {
  ProjectBlock,
  ProjectDetailResponse,
  ProjectMeta,
  ProjectSection,
} from "@/lib/types/project";

const ICONS: Record<string, LucideIcon> = {
  PenTool,
  Search,
  Palette,
  Code,
  Layers,
  LineChart,
  Users,
};
interface Sortable {
  sort_order: number | null;
}

function byOrder(a: Sortable, b: Sortable): number {
  return (a.sort_order ?? 0) - (b.sort_order ?? 0);
}

// Helper bilingual — eksplisit, bukan akses dinamis.
function metaLabel(row: ProjectMeta, language: Language): string {
  return language === "id" ? row.label_id : row.label_en;
}

function metaValue(row: ProjectMeta, language: Language): string {
  return (language === "id" ? row.value_id : row.value_en) ?? "";
}

function sectionTitle(section: ProjectSection, language: Language): string {
  return language === "id" ? section.title_id : section.title_en;
}

function blockContent(block: ProjectBlock, language: Language): string {
  return (language === "id" ? block.content_id : block.content_en) ?? "";
}

const RASTER = /\.(png|jpe?g)(\?|$)/i;

/** Ambil gambar pertama dari sections untuk dipakai sebagai OG image. */
export function pickOgImage(data: ProjectDetailResponse) {
  for (const section of data.sections) {
    for (const block of section.blocks) {
      if (block.type !== "image") continue;
      const m = block.media;
      console.log("KANDIDAT:", {
        url: m?.public_url,
        width: m?.width,
        height: m?.height,
      });
      if (block.type !== "image" || !m?.public_url) continue;
      if (!RASTER.test(m.public_url)) continue;          // buang SVG
      if (!m.width || !m.height) continue;                // dimensi tak diketahui
      if (m.width < 600 || m.width > 2400) continue;      // terlalu kecil / terlalu besar
      return { url: m.public_url, width: m.width, height: m.height };
    }
  }
  return null;
}

export interface ProjectSeo {
  title: string;
  description: string;
  image: string | null;
  imageAlt: string;
}

// ======================================================
//  META
// ======================================================

export function mapMetaRows(
  data: ProjectDetailResponse,
  language: Language,
): MetaRow[] {
  return [...data.meta].sort(byOrder).map((row) => ({
    label: metaLabel(row, language),
    value: row.badges.length === 0 ? metaValue(row, language) : undefined,
    badges:
      row.badges.length > 0
        ? [...row.badges].sort(byOrder).map((badge) => ({
            label: badge.label,
            icon: badge.icon ? ICONS[badge.icon] : undefined,
            iconColor: badge.icon_color ?? undefined,
          }))
        : undefined,
  }));
}

// ======================================================
//  SECTIONS
// ======================================================

export interface GroupedItem {
  id: string;
  /** `null` = blok pembuka sebelum heading pertama (tanpa judul). */
  label: string | null;
  blocks: ProjectBlock[];
}

export interface GroupedSection {
  id: string;
  title: string;
  items: GroupedItem[];
}

export function groupSections(
  data: ProjectDetailResponse,
  language: Language,
): GroupedSection[] {
  return [...data.sections].sort(byOrder).map((section) => {
    const items: GroupedItem[] = [];
    let current: GroupedItem | null = null;

    for (const block of [...section.blocks].sort(byOrder)) {
      if (block.type === "heading") {
        current = {
          id: block.id,
          label: blockContent(block, language),
          blocks: [],
        };
        items.push(current);
        continue;
      }

      if (current === null) {
        current = {
          id: `${section.id}-intro`,
          label: null,
          blocks: [],
        };
        items.push(current);
      }

      current.blocks.push(block);
    }

    return {
      id: section.id,
      title: sectionTitle(section, language),
      items,
    };
  });
}

// ======================================================
//  SIDEBAR
// ======================================================

export function mapSidebar(sections: GroupedSection[]): SidebarSection[] {
  return sections.map((section) => {
    const items: SidebarLink[] = [];

    for (const item of section.items) {
      if (!item.label) continue;
      items.push({ id: item.id, label: item.label });
    }

    return {
      id: section.id,
      label: section.title,
      defaultOpen: true,
      items,
    };
  });
}


function findFirstImage(
  data: ProjectDetailResponse,
): { url: string; alt: string | null } | null {
  for (const section of data.sections) {
    for (const block of section.blocks) {
      if (block.type === "image" && block.media?.public_url) {
        return {
          url: block.media.public_url,
          alt: block.media.alt_en ?? block.media.alt_id,
        };
      }
    }
  }
  return null;
}

export function mapSeo(
  data: ProjectDetailResponse,
  language: "en" | "id",
): ProjectSeo {
  const p = data.project;

  const title = language === "id" ? p.title_id : p.title_en;
  const description = language === "id" ? p.description_id : p.description_en;

  // Prioritas: cover dari RPC → gambar pertama di konten → null.
  const cover = p.cover?.public_url
    ? {
        url: p.cover.public_url,
        alt: language === "id" ? p.cover.alt_id : p.cover.alt_en,
      }
    : findFirstImage(data);

  return {
    title,
    description: description ?? "",
    image: cover?.url ?? null,
    imageAlt: cover?.alt ?? title,
  };
}