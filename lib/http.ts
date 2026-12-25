import { ApiError } from "./errors";

export function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}

export function handleError(err: unknown) {
  if (err instanceof ApiError) {
    return Response.json({ error: err.message, code: err.code }, { status: err.status });
  }
  console.error("[api]", err);
  return Response.json({ error: "Erreur interne du serveur", code: "internal" }, { status: 500 });
}

/** Lit un corps JSON de taille limitée ; un corps invalide donne 400, pas 500. */
export async function readJson<T>(req: Request, maxBytes = 100_000): Promise<T> {
  const len = Number(req.headers.get("content-length") || 0);
  if (len > maxBytes) throw new ApiError(413, "too_large", "Requête trop volumineuse");
  try {
    const text = await req.text();
    if (text.length > maxBytes) throw new ApiError(413, "too_large", "Requête trop volumineuse");
    return JSON.parse(text) as T;
  } catch (e) {
    if (e instanceof ApiError) throw e;
    throw new ApiError(400, "bad_json", "Corps JSON invalide");
  }
}
