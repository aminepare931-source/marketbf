import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { AwsClient } from "aws4fetch";

/**
 * Deux backends :
 * - Cloudflare R2 (prod) si R2_* est configuré : 10 Go gratuits, sortie gratuite.
 * - Disque local (.uploads/) en dev : servi par /api/uploads/<cle>.
 * L'application ne stocke en base qu'une URL, jamais l'image elle-même.
 */

const ALLOWED = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
  ["image/gif", "gif"],
  ["video/mp4", "mp4"],
  ["video/webm", "webm"],
]);

export const MAX_UPLOAD_BYTES = 6 * 1024 * 1024; // photos : 6 Mo
export const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // vidéos : 25 Mo

export const isVideoType = (contentType: string) => contentType.startsWith("video/");

/**
 * Normalise une URL de média acceptée en base : soit un fichier servi par nous
 * (/api/uploads/...), soit une URL https (R2, CDN). Tout le reste est rejeté,
 * ce qui bloque javascript:, data: et les chemins relatifs piégés.
 */
export function normalizeMediaUrl(value: unknown, max = 500): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v) return null;
  if (!/^(\/api\/uploads\/|https:\/\/)/.test(v)) return null;
  return v.slice(0, max);
}

export function extensionFor(contentType: string): string | null {
  return ALLOWED.get(contentType) ?? null;
}

const LOCAL_DIR = path.join(process.cwd(), ".uploads");

function r2Config() {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  const publicUrl = process.env.R2_PUBLIC_URL;
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicUrl) return null;
  return { accountId, accessKeyId, secretAccessKey, bucket, publicUrl };
}

export const usingR2 = () => r2Config() !== null;

export async function putImage(data: Uint8Array, contentType: string): Promise<{ key: string; url: string }> {
  const ext = extensionFor(contentType);
  if (!ext) throw new Error("Type d'image non pris en charge");
  const key = `${new Date().toISOString().slice(0, 7)}/${randomUUID()}.${ext}`;

  const cfg = r2Config();
  if (!cfg) {
    await mkdir(path.join(LOCAL_DIR, path.dirname(key)), { recursive: true });
    await writeFile(path.join(LOCAL_DIR, key), data);
    return { key, url: `/api/uploads/${key}` };
  }

  const client = new AwsClient({
    accessKeyId: cfg.accessKeyId,
    secretAccessKey: cfg.secretAccessKey,
    service: "s3",
    region: "auto",
  });
  const endpoint = `https://${cfg.accountId}.r2.cloudflarestorage.com/${cfg.bucket}/${key}`;
  const res = await client.fetch(endpoint, {
    method: "PUT",
    body: data as unknown as BodyInit,
    headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
  if (!res.ok) throw new Error(`R2 ${res.status}: ${await res.text()}`);
  return { key, url: `${cfg.publicUrl.replace(/\/$/, "")}/${key}` };
}

export const localUploadDir = LOCAL_DIR;
