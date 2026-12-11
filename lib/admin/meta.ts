import { all, insert, run, transaction } from "@/lib/local/db";
import type { ProjectBadge, ProjectMeta } from "@/lib/types/project";

export type MetaBadgeInput = Omit<ProjectBadge, "sort_order">;
export type MetaRowInput = Omit<ProjectMeta, "id" | "sort_order" | "badges"> & {
  badges: MetaBadgeInput[];
};
export type MetaRowFull = ProjectMeta;

export function getProjectMeta(projectId: string): MetaRowFull[] {
  const rows = all<Omit<ProjectMeta, "badges">>(`
    SELECT id, label_en, label_id, value_en, value_id, sort_order
    FROM project_meta_rows WHERE project_id = ? ORDER BY sort_order`, projectId);
  const badges = all<ProjectBadge & { meta_row_id: string }>(`
    SELECT b.meta_row_id, b.label, b.icon, b.icon_color, coalesce(b.sort_order, 0) AS sort_order
    FROM project_meta_badges b JOIN project_meta_rows r ON b.meta_row_id = r.id
    WHERE r.project_id = ? ORDER BY b.sort_order NULLS LAST`, projectId);
  return rows.map(row => ({ ...row, badges: badges.filter(b => b.meta_row_id === row.id) }));
}

export function replaceProjectMeta(projectId: string, rows: MetaRowInput[]) {
  transaction(() => {
    run("DELETE FROM project_meta_rows WHERE project_id = ?", projectId);
    rows.forEach(({ badges, ...fields }, index) => {
      const row = insert("project_meta_rows", { ...fields, project_id: projectId, sort_order: index + 1 });
      badges.forEach((badge, i) => {
        insert("project_meta_badges", { ...badge, meta_row_id: row.id, sort_order: i + 1 });
      });
    });
  });
}
