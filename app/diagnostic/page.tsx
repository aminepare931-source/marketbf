import { headers } from "next/headers";
import { runDiagnostics, selfOrigin, type Check, type Level } from "@/lib/diagnostics";

export const dynamic = "force-dynamic";
export const metadata = { title: "marketBF — Diagnostic", robots: { index: false, follow: false } };

const BOOT_FIX = "document.documentElement.classList.remove('mbf-boot');";
const ICON: Record<Level, string> = { ok: "✓", warn: "!", error: "✕", skip: "–" };
const TITLE: Record<Level, string> = {
  ok: "Tout fonctionne",
  warn: "Fonctionne, avec des points à régler",
  error: "Des éléments ne fonctionnent pas",
  skip: "",
};

const CSS = `
.dg{max-width:860px;margin:0 auto;padding:28px 16px 60px;font-family:inherit;color:#1f2328}
.dg h1{font-size:24px;margin:0 0 4px}.dg .sub{color:#667;margin:0 0 20px;font-size:14px}
.dg .banner{display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:12px;font-weight:700;margin-bottom:22px}
.dg .banner.ok{background:#e8f7ee;color:#11692f}.dg .banner.warn{background:#fff4e0;color:#8a5200}.dg .banner.error{background:#fdecec;color:#a11b1b}
.dg h2{font-size:16px;margin:26px 0 10px}
.dg ul{list-style:none;margin:0;padding:0;border:1px solid #e6e8eb;border-radius:12px;overflow:hidden;background:#fff}
.dg li{display:flex;gap:12px;padding:12px 14px;border-top:1px solid #eef0f2}.dg li:first-child{border-top:0}
.dg .ic{flex:0 0 24px;height:24px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;color:#fff}
.dg .ic.ok{background:#1f9d55}.dg .ic.warn{background:#f08c00}.dg .ic.error{background:#d64545}.dg .ic.skip{background:#aab}
.dg .lb{font-weight:600;font-size:14px;word-break:break-word}.dg .ms{color:#99a;font-weight:400;font-size:12px;margin-left:6px}
.dg .msg{font-size:14px;margin-top:2px}.dg .fix{font-size:13px;color:#555;margin-top:4px;background:#f6f7f9;border-radius:8px;padding:6px 8px}
.dg .act{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}
.dg .act a{padding:10px 14px;border-radius:10px;text-decoration:none;font-weight:600;font-size:14px;border:1px solid #e6e8eb;color:#1f2328;background:#fff}
.dg .act a.pr{background:#ff6a00;border-color:#ff6a00;color:#fff}
.dg .note{color:#778;font-size:12px;margin-top:22px}
`;

function List({ items }: { items: Check[] }) {
  return (
    <ul>
      {items.map((c) => (
        <li key={c.id}>
          <span className={`ic ${c.level}`}>{ICON[c.level]}</span>
          <div>
            <div className="lb">
              {c.label}
              {typeof c.ms === "number" && <span className="ms">{c.ms} ms</span>}
            </div>
            <div className="msg">{c.message}</div>
            {c.fix && c.level !== "ok" && <div className="fix">À faire : {c.fix}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function DiagnosticPage() {
  const r = await runDiagnostics(selfOrigin(await headers()));
  const when = new Date(r.checkedAt).toLocaleString("fr-FR", { timeZone: "Africa/Ouagadougou" });
  return (
    <main className="dg">
      <script dangerouslySetInnerHTML={{ __html: BOOT_FIX }} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h1>Diagnostic du serveur</h1>
      <p className="sub">
        Environnement : {r.environment}
        {r.commit ? ` · version ${r.commit}` : ""} · vérifié le {when}
      </p>
      <div className={`banner ${r.status}`}>
        <span className={`ic ${r.status}`}>{ICON[r.status]}</span>
        {TITLE[r.status]}
      </div>
      <h2>Base de données</h2>
      <List items={r.database} />
      <h2>Routes API</h2>
      <List items={r.routes} />
      <h2>Autres réglages</h2>
      <List items={r.config} />
      <div className="act">
        <a className="pr" href="/diagnostic">Relancer le diagnostic</a>
        <a href="/api/diagnostic">Rapport JSON</a>
        <a href="/">Retour au site</a>
      </div>
      <p className="note">
        Cette page n'affiche jamais l'adresse, l'hôte, l'utilisateur ni le mot de passe de la base, ni aucune clé.
        Seules la présence et la validité des réglages sont indiquées.
      </p>
    </main>
  );
}
