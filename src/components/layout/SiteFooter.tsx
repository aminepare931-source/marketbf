import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BRAND, BRAND_TAGLINE } from "@/lib/brand";

const MARKET_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/rayons", label: "Tous les rayons" },
  { href: "/favoris", label: "Mes favoris" },
];

export function SiteFooter() {
  return (
    <footer className="mt-8 bg-ink text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[1.4fr_1fr_1fr] md:px-5">
        <div>
          <p className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-sm bg-brand text-white">
              <Icon name="store" size={19} />
            </span>
            market<span className="text-brand">BF</span>
          </p>
          <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/70">
            {BRAND_TAGLINE} pour le Burkina Faso : produits locaux, vendeurs
            vérifiés, commande par WhatsApp.
          </p>
        </div>

        <nav aria-label="Le marché">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-white/50">
            Le marché
          </p>
          <ul className="mt-2 grid gap-1.5 text-sm">
            {MARKET_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/80 hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-white/50">
            Prochaines étapes
          </p>
          <ul className="mt-2 grid gap-1.5 text-sm text-white/60">
            <li>Comptes et annonces vendeurs</li>
            <li>Messagerie et commandes</li>
            <li>Paiement Mobile Money</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1440px] px-4 py-4 text-xs leading-relaxed text-white/50 md:px-5">
          © 2026 {BRAND} — Projet de démonstration. Aucun paiement n&apos;est
          traité sur ce site. Les prix et les fiches vendeurs sont ceux du
          catalogue de démonstration.
        </p>
      </div>
    </footer>
  );
}
