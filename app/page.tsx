import { readFileSync } from "node:fs";
import path from "node:path";

// La page est générée au moment du build (statique).
export const dynamic = "force-static";

// L'application d'origine (HTML + scripts de public/js/) est servie telle quelle.
// dangerouslySetInnerHTML garantit que React ne réécrit jamais ce contenu :
// les scripts s'exécutent dans l'ordre pendant le chargement de la page, comme avant.
// Pour migrer une partie vers React, créez une nouvelle route dans app/ (ex. app/produit/[id]/page.tsx).
const shell = readFileSync(path.join(process.cwd(), "legacy", "shell.html"), "utf8");

export default function Home() {
  return <div id="mbf-root" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shell }} />;
}
