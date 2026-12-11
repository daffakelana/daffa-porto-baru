import { all, insert, one, run, transaction, update } from "@/lib/local/db";
import type { Tables, TablesInsert, TablesUpdate } from "@/lib/types/database";

type CollectionRow = Tables<"collections">;
export interface CollectionWithCount extends CollectionRow {
  project_count: number;
}

export interface CollectionMember {
  project_id: string;
  sort_order: number;
  title_en: string;
  slug: string;
  status: string;
}

export function listCollections() {
  return all<CollectionWithCount>(`
    SELECT c.*, count(cp.id) AS project_count FROM collections c
    LEFT JOIN collection_projects cp ON cp.collection_id = c.id
    GROUP BY c.id ORDER BY c.sort_order`);
}

export function getCollectionById(id: string) {
  return one<CollectionRow>("SELECT * FROM collections WHERE id = ?", id);
}

export function createCollection(input: TablesInsert<"collections">) {
  return insert("collections", input);
}

export function updateCollection(id: string, input: TablesUpdate<"collections">) {
  update("collections", id, input);
}

export function deleteCollection(id: string) {
  run("DELETE FROM collections WHERE id = ?", id);
}

export function getCollectionMembers(collectionId: string) {
  return all<CollectionMember>(`
    SELECT cp.project_id, cp.sort_order, p.title_en, p.slug, p.status
    FROM collection_projects cp JOIN projects p ON p.id = cp.project_id
    WHERE cp.collection_id = ? ORDER BY cp.sort_order`, collectionId);
}

export function setCollectionMembers(collectionId: string, projectIds: string[]) {
  transaction(() => {
    run("DELETE FROM collection_projects WHERE collection_id = ?", collectionId);
    projectIds.forEach((project_id, index) => {
      insert("collection_projects", { collection_id: collectionId, project_id, sort_order: index + 1 });
    });
  });
}

export function getProjectCollectionIds(projectId: string) {
  return all<{ collection_id: string }>(
    "SELECT collection_id FROM collection_projects WHERE project_id = ?", projectId,
  ).map(row => row.collection_id);
}

export function setProjectCollections(projectId: string, collectionIds: string[]) {
  transaction(() => {
    const current = new Set(getProjectCollectionIds(projectId));
    const target = new Set(collectionIds);
    for (const id of current) {
      if (!target.has(id)) {
        run("DELETE FROM collection_projects WHERE collection_id = ? AND project_id = ?", id, projectId);
      }
    }
    for (const id of target) {
      if (current.has(id)) continue;
      const last = one<{ next: number }>(
        "SELECT coalesce(max(sort_order), 0) + 1 AS next FROM collection_projects WHERE collection_id = ?", id,
      )!;
      insert("collection_projects", { project_id: projectId, collection_id: id, sort_order: last.next });
    }
  });
}
