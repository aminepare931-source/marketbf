import { requireUser } from "@/lib/auth";
import { badRequest, tooMany } from "@/lib/errors";
import { handleError, json } from "@/lib/http";
import {
  MAX_UPLOAD_BYTES,
  MAX_VIDEO_BYTES,
  putImage,
  extensionFor,
  isVideoType,
} from "@/lib/storage";

export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_IMAGES_PER_WINDOW = 20;
const MAX_VIDEOS_PER_WINDOW = 5;

const imageHits = new Map<string, number[]>();
const videoHits = new Map<string, number[]>();

function rateLimit(hits: Map<string, number[]>, userId: string, max: number, label: string) {
  const now = Date.now();
  const list = (hits.get(userId) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= max) throw tooMany(`Trop d'envois de ${label}, réessayez dans une minute`);
  list.push(now);
  hits.set(userId, list);
}

export async function POST(req: Request) {
  try {
    const user = await requireUser();

    // On borne d'abord sur l'en-tête pour ne pas lire un fichier énorme en mémoire.
    const declared = Number(req.headers.get("content-length") || 0);
    if (declared > MAX_VIDEO_BYTES + 4096) throw badRequest("Fichier trop lourd (25 Mo maximum)");

    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) throw badRequest("Aucun fichier reçu");

    const video = isVideoType(file.type);

    if (video) {
      rateLimit(videoHits, user.id, MAX_VIDEOS_PER_WINDOW, "vidéos");
      if (file.size > MAX_VIDEO_BYTES) throw badRequest("Vidéo trop lourde (25 Mo maximum)");
    } else {
      rateLimit(imageHits, user.id, MAX_IMAGES_PER_WINDOW, "images");
      if (file.size > MAX_UPLOAD_BYTES) throw badRequest("Image trop lourde (6 Mo maximum)");
    }

    const ext = extensionFor(file.type);
    if (!ext) {
      throw badRequest(
        video
          ? "Format vidéo non pris en charge (MP4, WebM)"
          : "Format d'image non pris en charge (JPG, PNG, WebP, AVIF, GIF)",
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    // Vérification des octets magiques : on ne se fie pas au type déclaré par le navigateur.
    if (!looksLike(bytes, ext)) {
      throw badRequest(video ? "Le fichier n'est pas une vidéo valide" : "Le fichier n'est pas une image valide");
    }

    const { url } = await putImage(bytes, file.type);
    return json({ url, type: video ? "video" : "image" }, 201);
  } catch (e) {
    return handleError(e);
  }
}

function hex(b: Uint8Array, i: number, n: number): string {
  return Array.from(b.slice(i, i + n))
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}

function ascii(b: Uint8Array, i: number, n: number): string {
  return String.fromCharCode(...Array.from(b.slice(i, i + n)));
}

function looksLike(b: Uint8Array, ext: string): boolean {
  switch (ext) {
    case "jpg":
      return hex(b, 0, 3) === "ffd8ff";
    case "png":
      return hex(b, 0, 8) === "89504e470d0a1a0a";
    case "gif":
      return hex(b, 0, 4) === "47494638";
    case "webp":
      return hex(b, 0, 4) === "52494646" && hex(b, 8, 4) === "57454250";
    case "avif":
      return hex(b, 4, 8) === "6674797061766966";
    case "mp4":
      // ISO-BMFF : la boîte "ftyp" commence à l'offset 4 (mp4, m4v, mov rapide).
      return ascii(b, 4, 4) === "ftyp";
    case "webm":
      // Matroska/WebM : EBML header 0x1A45DFA3.
      return hex(b, 0, 4) === "1a45dfa3";
    default:
      return false;
  }
}
