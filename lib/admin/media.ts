import { randomUUID } from "node:crypto";
import { renameSync, unlinkSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { all, insert, one, run, transaction, update } from "@/lib/local/db";
import { mediaFilePath, IMAGE_TYPES } from "@/lib/local/media";
import type { Tables } from "@/lib/types/database";

type MediaRow = Tables<"media_assets">;

export function listMedia() {
  return all<MediaRow>("SELECT * FROM media_assets ORDER BY created_at DESC");
}

export function getMediaById(id: string) {
  return one<MediaRow>("SELECT * FROM media_assets WHERE id = ?", id);
}

interface UploadInput {
  file: File;
  altEn: string | null;
  altId: string | null;
  width: number | null;
  height: number | null;
}

export async function uploadMedia({ file, altEn, altId, width, height }: UploadInput) {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = IMAGE_TYPES.get(ext);
  if (!mime || (file.type && file.type !== mime)) throw new Error("Format gambar tidak sesuai.");

  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 60) || "file";
  const storagePath = `${randomUUID()}-${base}.${ext}`;
  const filePath = mediaFilePath(storagePath);
  await writeFile(filePath, new Uint8Array(await file.arrayBuffer()), { flag: "wx" });
  try {
    return insert("media_assets", {
      filename: file.name, storage_path: storagePath, public_url: "/media/" + storagePath,
      mime_type: mime, size: file.size, alt_en: altEn, alt_id: altId, width, height,
    });
  } catch (error) {
    unlinkSync(filePath);
    throw error;
  }
}

export function updateMediaAlt(id: string, altEn: string | null, altId: string | null) {
  update("media_assets", id, { alt_en: altEn, alt_id: altId });
}

function isMediaInUse(id: string) {
  return one(`SELECT 1 FROM project_blocks WHERE media_id = ?
    UNION ALL SELECT 1 FROM projects WHERE cover_media_id = ? OR thumbnail_media_id = ?
    UNION ALL SELECT 1 FROM collections WHERE hero_media_id = ? LIMIT 1`, id, id, id, id) !== null;
}

export function deleteMedia(id: string) {
  let original = "";
  let staged = "";
  try {
    transaction(() => {
      const media = getMediaById(id);
      if (!media || isMediaInUse(id)) return;
      original = mediaFilePath(media.storage_path);
      const pending = original + "." + randomUUID() + ".pending";
      renameSync(original, pending);
      staged = pending;
      run("DELETE FROM media_assets WHERE id = ?", id);
    });
  } catch (error) {
    if (staged) renameSync(staged, original);
    throw error;
  }
  if (staged) unlinkSync(staged);
}
