import { sql } from "drizzle-orm";

/**
 * Diagnostic de la base et des routes API.
 * Règle : rien de secret ne sort d'ici. Pas d'URL, pas d'hôte, pas d'utilisateur,
 * pas de mot de passe, pas de message d'erreur brut de Postgres (il peut contenir l'hôte).
 * Seuls des codes et des messages rédigés à l'avance sont renvoyés.
 */

export type Level = "ok" | "warn" | "error" | "skip";
export type Check = { id: string; label: string; level: Level; message: string; fix?: string; ms?: number };

type DbIssue = { code: string; message: string; fix: string };

const FIX_ENV =
  "Dans Vercel > Settings > Environment Variables, ajoutez DATABASE_URL (Production et Preview), puis redéployez.";

/** Traduit une erreur Postgres / réseau en message clair, sans rien recopier de l'erreur d'origine. */
export function classifyDbError(err: unknown, depth = 0): DbIssue | null {
  if (!err || typeof err !== "object" || depth > 4) return null;
  // Drizzle enveloppe l'erreur Postgres (« Failed query ») : la vraie cause est dans .cause.
  const inner = (err as { cause?: unknown }).cause;
  if (inner) {
    const found = classifyDbError(inner, depth + 1);
    if (found) return found;
  }
  const e = err as { code?: unknown; message?: unknown };
  const code = typeof e.code === "string" ? e.code : "";
  const msg = typeof e.message === "string" ? e.message : "";
  if (code === "DB_URL_MISSING" || msg === "DATABASE_URL manquant")
    return { code: "db_not_configured", message: "La base de données n'est pas configurée (DATABASE_URL absente).", fix: FIX_ENV };
  if (code === "DB_URL_INVALID")
    return { code: "db_url_invalid", message: "DATABASE_URL est présente mais n'est pas une adresse PostgreSQL valide.", fix: "Elle doit ressembler à postgresql://utilisateur:motdepasse@hôte:5432/base?sslmode=require." };
  if (code === "ENOTFOUND" || code === "EAI_AGAIN")
    return { code: "db_host_not_found", message: "L'adresse du serveur de base de données est introuvable.", fix: "Vérifiez l'hôte dans DATABASE_URL (copiez-le à nouveau depuis votre fournisseur : Neon, Supabase…)." };
  if (code === "ECONNREFUSED")
    return { code: "db_refused", message: "Le serveur de base de données refuse la connexion.", fix: "Vérifiez le port dans DATABASE_URL et que la base est démarrée." };
  if (code === "ETIMEDOUT" || /timeout/i.test(msg))
    return { code: "db_timeout", message: "La base de données ne répond pas (délai dépassé).", fix: "La base est peut-être en veille ou bloquée par un pare-feu : autorisez les connexions depuis Vercel." };
  if (code === "28P01" || code === "28000")
    return { code: "db_auth_failed", message: "Identifiant ou mot de passe de la base refusé.", fix: "Régénérez le mot de passe chez votre fournisseur et mettez à jour DATABASE_URL." };
  if (code === "3D000")
    return { code: "db_missing", message: "La base indiquée dans DATABASE_URL n'existe pas.", fix: "Vérifiez le nom de la base à la fin de DATABASE_URL." };
  if (code === "42P01")
    return { code: "db_tables_missing", message: "Les tables de la base n'ont pas encore été créées.", fix: "Lancez « npx drizzle-kit push » avec DATABASE_URL pour créer les tables." };
  if (/ssl|certificate/i.test(msg) || code === "DEPTH_ZERO_SELF_SIGNED_CERT" || code === "SELF_SIGNED_CERT_IN_CHAIN")
    return { code: "db_ssl", message: "La connexion sécurisée (SSL) à la base a échoué.", fix: "Ajoutez ?sslmode=require à la fin de DATABASE_URL." };
  if (/^(08|53|57)/.test(code))
    return { code: "db_unavailable", message: "La base de données est momentanément indisponible.", fix: "Réessayez dans un instant ; vérifiez l'état de la base chez votre fournisseur." };
  return null;
}

/** Vérifie la forme de DATABASE_URL sans jamais renvoyer sa valeur. */
export function checkDatabaseUrl(): Check {
  const raw = process.env.DATABASE_URL;
  const base = { id: "env", label: "Variable DATABASE_URL" };
  if (!raw || !raw.trim()) return { ...base, level: "error", message: "Absente sur ce déploiement.", fix: FIX_ENV };
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return { ...base, level: "error", message: "Présente mais illisible (ce n'est pas une adresse valide).", fix: "Elle doit ressembler à postgresql://utilisateur:motdepasse@hôte:5432/base?sslmode=require (sans guillemets ni espaces)." };
  }
  if (!/^postgres(ql)?:$/.test(u.protocol))
    return { ...base, level: "error", message: "Présente mais ne commence pas par postgresql://.", fix: "Copiez l'adresse de connexion PostgreSQL de votre fournisseur." };
  const missing = [!u.hostname && "l'hôte", !u.username && "l'utilisateur", !u.password && "le mot de passe", u.pathname.length <= 1 && "le nom de la base"].filter(Boolean);
  if (missing.length)
    return { ...base, level: "error", message: `Présente mais incomplète : il manque ${missing.join(", ")}.`, fix: "Copiez à nouveau l'adresse complète depuis votre fournisseur." };
  const local = /^(localhost|127\.0\.0\.1|::1)$/.test(u.hostname);
  if (local && process.env.VERCEL)
    return { ...base, level: "error", message: "Pointe vers une base locale (localhost), injoignable depuis Vercel.", fix: "Utilisez une base hébergée (Neon, Supabase…)." };
  const ssl = u.searchParams.get("sslmode") || u.searchParams.get("ssl");
  if (!ssl && !local)
    return { ...base, level: "warn", message: "Présente et bien formée, mais sans sslmode.", fix: "La plupart des hébergeurs exigent ?sslmode=require à la fin de l'adresse." };
  return { ...base, level: "ok", message: "Présente et bien formée." };
}

const TABLES = ["users", "sessions", "shops", "products", "orders", "messages", "notifications"];

/** Connexion + présence des tables. Ne lance rien si la variable est absente. */
export async function checkDatabase(envOk: boolean): Promise<Check[]> {
  const conn = { id: "db", label: "Connexion à la base" };
  const tables = { id: "tables", label: "Tables de l'application" };
  if (!envOk)
    return [
      { ...conn, level: "skip", message: "Non testée : corrigez d'abord DATABASE_URL." },
      { ...tables, level: "skip", message: "Non vérifiées." },
    ];
  const { db } = await import("@/db");
  const t0 = Date.now();
  try {
    await Promise.race([
      db.execute(sql`select 1`),
      new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error("timeout"), { code: "ETIMEDOUT" })), 6000)),
    ]);
  } catch (e) {
    const i = classifyDbError(e) ?? { code: "db_error", message: "La connexion a échoué pour une raison inconnue.", fix: "Consultez les journaux Vercel (Functions) pour le détail." };
    return [
      { ...conn, level: "error", message: i.message, fix: i.fix, ms: Date.now() - t0 },
      { ...tables, level: "skip", message: "Non vérifiées : la connexion a échoué." },
    ];
  }
  const out: Check[] = [{ ...conn, level: "ok", message: "La base répond.", ms: Date.now() - t0 }];
  try {
    const r = await db.execute(
      sql`select table_name from information_schema.tables where table_schema = current_schema()`
    );
    const rows = (r as unknown as { rows: { table_name: string }[] }).rows ?? [];
    const have = new Set(rows.map((x) => x.table_name));
    const miss = TABLES.filter((t) => !have.has(t));
    out.push(
      miss.length
        ? { ...tables, level: "error", message: `Manquantes : ${miss.join(", ")}.`, fix: "Lancez « npx drizzle-kit push » avec DATABASE_URL pour créer les tables." }
        : { ...tables, level: "ok", message: `Les ${TABLES.length} tables sont présentes.` }
    );
  } catch (e) {
    out.push({ ...tables, level: "error", message: classifyDbError(e)?.message ?? "Impossible de lister les tables." });
  }
  return out;
}

/** Routes testées sans rien écrire : lectures, ou appels sans session qui doivent être refusés proprement. */
const ROUTES: { path: string; method?: "GET" | "POST"; label: string; expect: number[]; body?: string }[] = [
  { path: "/api/health", label: "Santé", expect: [200] },
  { path: "/api/products?limit=1", label: "Produits (liste)", expect: [200] },
  { path: "/api/shops", label: "Boutiques (liste)", expect: [200] },
  { path: "/api/auth/me", label: "Session en cours", expect: [200] },
  { path: "/api/orders", label: "Commandes (sans connexion → refus attendu)", expect: [401] },
  { path: "/api/notifications", label: "Notifications (sans connexion → refus attendu)", expect: [401] },
  { path: "/api/turnstile", method: "POST", body: "{}", label: "Vérification anti-robot", expect: [200, 400] },
];

export async function checkRoutes(origin: string): Promise<Check[]> {
  return Promise.all(
    ROUTES.map(async (r): Promise<Check> => {
      const base = { id: `route:${r.path}`, label: `${r.method ?? "GET"} ${r.path.split("?")[0]} — ${r.label}` };
      const t0 = Date.now();
      try {
        const res = await fetch(origin + r.path, {
          method: r.method ?? "GET",
          headers: { "content-type": "application/json", "x-mbf-diagnostic": "1" },
          body: r.body,
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        const ms = Date.now() - t0;
        let code = "";
        try {
          const j = (await res.json()) as { code?: unknown; error?: unknown };
          code = typeof j.code === "string" ? j.code : typeof j.error === "string" && r.path === "/api/turnstile" ? j.error : "";
        } catch {
          /* réponse non JSON */
        }
        if (r.expect.includes(res.status)) {
          const note = code === "not-configured" ? " (clés Turnstile absentes : l'ancien calcul anti-robot est utilisé)" : "";
          return { ...base, level: note ? "warn" : "ok", message: `Répond normalement (HTTP ${res.status})${note}.`, ms };
        }
        if (res.status === 503 && code.startsWith("db_"))
          return { ...base, level: "error", message: `Indisponible à cause de la base (HTTP 503, ${code}).`, fix: "Corrigez d'abord les points « base de données » ci-dessus.", ms };
        if (res.status === 404) return { ...base, level: "error", message: "Route introuvable (HTTP 404) : elle n'est pas déployée.", ms };
        return { ...base, level: "error", message: `Réponse inattendue : HTTP ${res.status}${code ? ` (${code})` : ""}.`, fix: "Consultez les journaux Vercel (Functions) pour le détail.", ms };
      } catch {
        return { ...base, level: "error", message: "Pas de réponse en 8 secondes.", ms: Date.now() - t0 };
      }
    })
  );
}

export function otherConfig(): Check[] {
  const has = (k: string) => Boolean(process.env[k]?.trim());
  const ts = has("NEXT_PUBLIC_TURNSTILE_SITE_KEY") && has("TURNSTILE_SECRET_KEY");
  const r2 = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET", "R2_PUBLIC_URL"].every(has);
  return [
    { id: "turnstile", label: "Cloudflare Turnstile", level: ts ? "ok" : "warn", message: ts ? "Les 2 clés sont configurées." : "Clés absentes : l'ancien calcul anti-robot reste utilisé.", fix: ts ? undefined : "Ajoutez NEXT_PUBLIC_TURNSTILE_SITE_KEY et TURNSTILE_SECRET_KEY dans Vercel." },
    { id: "r2", label: "Stockage des photos (Cloudflare R2)", level: r2 ? "ok" : "warn", message: r2 ? "Configuré." : process.env.VERCEL ? "Non configuré : les envois de photos ne seront pas conservés sur Vercel." : "Non configuré : photos enregistrées sur le disque local (développement).", fix: r2 ? undefined : "Ajoutez les 5 variables R2_* dans Vercel." },
  ];
}

export async function runDiagnostics(origin: string) {
  const env = checkDatabaseUrl();
  const [dbChecks, routes] = await Promise.all([checkDatabase(env.level !== "error"), checkRoutes(origin)]);
  const all = [env, ...dbChecks, ...routes, ...otherConfig()];
  const status: Level = all.some((c) => c.level === "error") ? "error" : all.some((c) => c.level === "warn") ? "warn" : "ok";
  return {
    status,
    checkedAt: new Date().toISOString(),
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "inconnu",
    commit: (process.env.VERCEL_GIT_COMMIT_SHA || "").slice(0, 7) || null,
    database: [env, ...dbChecks],
    routes,
    config: otherConfig(),
  };
}

/**
 * Origine pour appeler nos propres routes. L'en-tête Host n'est accepté que s'il désigne ce site
 * (localhost ou un domaine Vercel de ce projet) : le serveur ne peut pas être poussé à appeler un autre site.
 */
export function selfOrigin(h: Headers): string {
  const host = (h.get("x-forwarded-host") || h.get("host") || "").toLowerCase();
  const allowed = new Set(
    [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL, "marketbf.vercel.app"]
      .filter(Boolean)
      .map((x) => String(x).toLowerCase())
  );
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return `http://${host}`;
  if (allowed.has(host)) return `https://${host}`;
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return prod ? `https://${prod}` : "http://localhost:3000";
}
