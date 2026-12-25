import { readFile } from "node:fs/promises";
import path from "node:path";
import { localUploadDir, extensionFor } from "@/lib/storage";

export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
};

const SAFE_PATH = /^\d{4}-\d{2}\/[a-f0-9-]+\.(jpg|png|webp|avif|gif|mp4|webm)$/;

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await ctx.params;
  const rel = parts.join("/");
  // Empêche toute remontée de répertoire.
  if (!SAFE_PATH.test(rel)) return new Response("Not found", { status: 404 });
  const ext = rel.split(".").pop()!;
  if (!extensionFor(TYPES[ext] || "")) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(localUploadDir, rel));
    return new Response(data, {
      headers: {
        "Content-Type": TYPES[ext],
        "Cache-Control": "public, max-age=31536000, immutable",
        "Accept-Ranges": "bytes",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
