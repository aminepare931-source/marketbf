import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

// Le nom « marketBF » est provisoire : le changer ici, dans app/manifest.ts
// et dans la constante BRAND de public/js/legacy/05-catalog-and-helpers.js.
export const metadata: Metadata = {
  title: "marketBF — Le marché en ligne",
  description: "marketBF : achetez et vendez près de chez vous.",
  icons: { icon: "/assets/icon-192.png" },
  openGraph: {
    title: "marketBF",
    description: "Le marché en ligne : produits, boutiques et services près de chez vous.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff6a00",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // suppressHydrationWarning : les scripts d'origine modifient <html> (thème) et <body> avant que React ne s'initialise.
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Styles de base dans <head> : les scripts d'origine ajoutent leurs propres <style> après eux,
            et les feuilles public/css/enhancements/ (en fin de legacy/shell.html) passent après tout le reste. */}
        <link rel="stylesheet" href="/css/fonts.css" />
        <link rel="stylesheet" href="/css/base.css" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
