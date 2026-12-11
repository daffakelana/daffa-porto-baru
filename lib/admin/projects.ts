import { all, insert, one, run, update } from "@/lib/local/db";
import type { Tables, TablesInsert, TablesUpdate } from "@/lib/types/database";

export function listProjects() {
  return all<Tables<"projects">>("SELECT * FROM projects ORDER BY sort_order, created_at DESC");
}

export function getProjectById(id: string) {
  return one<Tables<"projects">>("SELECT * FROM projects WHERE id = ?", id);
}

export function createProject(input: TablesInsert<"projects">) {
  return insert("projects", input);
}

export function updateProject(id: string, input: TablesUpdate<"projects">) {
  update("projects", id, input);
}

export function deleteProject(id: string) {
  run("DELETE FROM projects WHERE id = ?", id);
}
