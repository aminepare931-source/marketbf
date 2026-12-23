// Vérifie côté serveur le jeton Cloudflare Turnstile envoyé par les formulaires de connexion / inscription.
// La clé secrète reste sur le serveur : variable TURNSTILE_SECRET_KEY dans Vercel (jamais dans le code).
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return Response.json({ success: false, error: "not-configured" });
  let token = "";
  try {
    const body = (await req.json()) as { token?: unknown };
    token = typeof body.token === "string" ? body.token.slice(0, 2048) : "";
  } catch {
    /* corps invalide */
  }
  if (!token) return Response.json({ success: false, error: "missing-token" }, { status: 400 });
  const form = new URLSearchParams({ secret, response: token });
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) form.set("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = (await r.json()) as { success?: boolean; "error-codes"?: string[] };
    return Response.json({ success: !!j.success, error: j.success ? undefined : (j["error-codes"] || []).join(",") || "rejected" });
  } catch {
    return Response.json({ success: false, error: "verify-failed" }, { status: 502 });
  }
}
