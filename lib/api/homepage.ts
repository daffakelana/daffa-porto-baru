import { DEFAULT_COLLECTION_SLUG } from "@/lib/collections";
import { all, one } from "@/lib/local/db";
import type { HomepageCollection, HomepageCover, HomepageProject, HomepageResponse } from "@/lib/types/homepage";

export async function getHomepage(
  collectionSlug: string = DEFAULT_COLLECTION_SLUG,
): Promise<HomepageResponse | null> {
  const collection = one<HomepageCollection>(`
    SELECT id, slug, name, is_default, description_en, description_id,
           seo_title_en, seo_title_id, seo_description_en, seo_description_id
    FROM collections WHERE slug = ? AND status = 'published'`, collectionSlug);
  if (!collection) return null;

  const rows = all<Omit<HomepageProject, "cover"> & Omit<HomepageCover, "public_url"> & {
    public_url: string | null;
    role_badges: string | null;
  }>(`
    SELECT p.id, p.slug, p.company, p.year, p.title_en, p.title_id, p.type_en, p.type_id,
           p.description_en, p.description_id, p.featured, cp.sort_order,
           p.website_url, p.case_study_in_progress,
           r.value_en AS role_en, r.value_id AS role_id,
           (SELECT group_concat(b.label, ' & ' ORDER BY b.sort_order NULLS LAST, b.id)
            FROM project_meta_badges b WHERE b.meta_row_id = r.id) AS role_badges,
           m.public_url, m.alt_en, m.alt_id
    FROM collection_projects cp JOIN projects p ON p.id = cp.project_id
    LEFT JOIN media_assets m ON m.id = coalesce(p.thumbnail_media_id, p.cover_media_id)
    LEFT JOIN project_meta_rows r ON r.id = (
      SELECT id FROM project_meta_rows
      WHERE project_id = p.id AND trim(label_en) = 'Role' COLLATE NOCASE
      ORDER BY sort_order, id LIMIT 1
    )
    WHERE cp.collection_id = ? AND p.status = 'published' ORDER BY cp.sort_order`, collection.id);
  const projects = rows.map(({ public_url, alt_en, alt_id, role_badges, ...project }) => ({
    ...project,
    role_en: role_badges ?? project.role_en,
    role_id: role_badges ?? project.role_id,
    cover: public_url ? { public_url, alt_en, alt_id } : null,
  }));
  return { collection, projects };
}
