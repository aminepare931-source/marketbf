import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

import { CartDrawer } from "@/components/shop/CartDrawer";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { Toast } from "@/components/shop/Toast";
import { MobileNav } from "@/components/layout/MobileNav";
import { RightRail } from "@/components/layout/RightRail";
import { SearchBar } from "@/components/layout/SearchBar";
import { SideNav } from "@/components/layout/SideNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BRAND, SITE_DESCRIPTION } from "@/lib/brand";

const jakarta = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: `${BRAND} — Le marché en ligne`,
    template: `%s · ${BRAND}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/assets/icon-192.png",
    apple: "/assets/icon-192.png",
  },
  openGraph: {
    title: `${BRAND} — Le marché en ligne`,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "fr_BF",
    siteName: BRAND,
    images: ["/assets/hero/hero-1.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ff6a00",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={jakarta.variable}>
      <body className="min-h-dvh bg-canvas text-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>

        <ShopProvider>
          <SiteHeader />

          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 px-3 pb-28 pt-1 md:px-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-5 lg:pb-10 xl:grid-cols-[220px_minmax(0,1fr)_300px]">
            <SideNav />
            <main id="contenu" className="min-w-0">
              <SearchBar />
              {children}
            </main>
            <RightRail />
          </div>

          <SiteFooter />
          <MobileNav />
          <CartDrawer />
          <Toast />
        </ShopProvider>
      </body>
    </html>
  );
}
