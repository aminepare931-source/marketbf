import { runDiagnostics, selfOrigin } from "@/lib/diagnostics";

export const dynamic = "force-dynamic";

// Rapport JSON du diagnostic (même contenu que la page /diagnostic). Aucun secret n'y figure.
export async function GET(req: Request) {
  const report = await runDiagnostics(selfOrigin(req.headers));
  return Response.json(report, {
    status: report.status === "error" ? 503 : 200,
    headers: { "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
