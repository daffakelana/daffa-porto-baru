import { all, insert, run, transaction } from "@/lib/local/db";
import type { ProjectBlock, ProjectBlockType, ProjectMedia, ProjectSection } from "@/lib/types/project";

export type BlockType = ProjectBlockType;
export type BlockInput = Omit<ProjectBlock, "id" | "sort_order" | "media"> & { id?: string };
export interface SectionInput {
  id?: string;
  title_en: string;
  title_id: string;
  blocks: BlockInput[];
}
export type BlockFull = ProjectBlock;
export type SectionFull = ProjectSection;

export function getProjectSections(projectId: string): SectionFull[] {
  const sections = all<Omit<ProjectSection, "blocks">>(`
    SELECT id, title_en, title_id, coalesce(sort_order, 0) AS sort_order
    FROM project_sections WHERE project_id = ? ORDER BY project_sections.sort_order NULLS LAST`, projectId);
  const rows = all<BlockFull & Omit<ProjectMedia, "id" | "public_url"> & {
    section_id: string;
    public_url: string | null;
  }>(`
    SELECT b.id, b.section_id, b.type, b.content_en, b.content_id, b.caption_en, b.caption_id,
           b.embed_url, b.media_id, coalesce(b.sort_order, 0) AS sort_order,
           m.public_url, m.alt_en, m.alt_id, m.width, m.height
    FROM project_blocks b JOIN project_sections s ON s.id = b.section_id
    LEFT JOIN media_assets m ON m.id = b.media_id
    WHERE s.project_id = ? ORDER BY b.sort_order NULLS LAST`, projectId);
  const blocks = rows.map(({ public_url, alt_en, alt_id, width, height, ...block }) => ({
    ...block,
    media: block.media_id && public_url
      ? { id: block.media_id, public_url, alt_en, alt_id, width, height }
      : null,
  }));
  return sections.map(s => ({ ...s, blocks: blocks.filter(b => b.section_id === s.id) }));
}

export function replaceProjectSections(projectId: string, sections: SectionInput[]) {
  transaction(() => {
    run("DELETE FROM project_sections WHERE project_id = ?", projectId);
    sections.forEach((section, index) => {
      const row = insert("project_sections", {
        project_id: projectId, title_en: section.title_en, title_id: section.title_id, sort_order: index + 1,
      });
      section.blocks.forEach((block, i) => {
        insert("project_blocks", { ...block, section_id: row.id, sort_order: i + 1 });
      });
    });
  });
}
