import "server-only";
import path from "node:path";

export const IMAGE_TYPES = new Map([
  ["png", "image/png"], ["jpg", "image/jpeg"], ["jpeg", "image/jpeg"],
  ["webp", "image/webp"], ["gif", "image/gif"], ["svg", "image/svg+xml"],
]);

export function isMediaPath(key: string) {
  return /^(?:dummy\/)?[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(key) &&
    IMAGE_TYPES.has(path.extname(key).slice(1).toLowerCase());
}

export function mediaFilePath(key: string) {
  if (!isMediaPath(key)) throw new Error("Nama file media tidak valid.");
  return path.join(process.cwd(), "media", key);
}
