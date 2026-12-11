import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { one } from "@/lib/local/db";
import { IMAGE_TYPES, isMediaPath, mediaFilePath } from "@/lib/local/media";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const key = (await params).path.join("/");
  if (!isMediaPath(key) || !one("SELECT id FROM media_assets WHERE storage_path = ?", key)) {
    return new Response(null, { status: 404 });
  }
  try {
    const bytes = await readFile(mediaFilePath(key));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": IMAGE_TYPES.get(extname(key).slice(1).toLowerCase())!,
        "Content-Length": String(bytes.length),
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Response(null, { status: 404 });
    throw error;
  }
}
