import { cache } from "react";
import { isAuthed } from "@/lib/admin/auth";
import { getProjectSections } from "@/lib/admin/blocks";
import { getProjectMeta } from "@/lib/admin/meta";
import { one } from "@/lib/local/db";
import type { Tables } from "@/lib/types/database";
import type { ProjectDetailResponse, ProjectMedia } from "@/lib/types/project";

export const getProject = cache(async (slug: string): Promise<ProjectDetailResponse | null> => {
  const project = one<Tables<"projects">>("SELECT * FROM projects WHERE slug = ?", slug);
  if (!project || (project.status !== "published" && !(await isAuthed()))) return null;
  if (project.website_url || project.case_study_in_progress) {
    return { project, meta: [], sections: [] };
  }

  const cover = one<ProjectMedia>(`
    SELECT id, public_url, alt_en, alt_id, width, height FROM media_assets WHERE id = ?`,
    project.cover_media_id,
  );
  return {
    project: { ...project, cover },
    meta: getProjectMeta(project.id),
    sections: getProjectSections(project.id),
  };
});
