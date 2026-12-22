"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useShop } from "@/components/shop/ShopProvider";
import { cn } from "@/lib/cn";

const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/rayons", label: "Rayons", icon: "grid" },
  { href: "/favoris", label: "Mes favoris", icon: "heart" },
];

export function SideNav() {
  const pathname = usePathname();
  const { cartCount, openCart, hydrated } = useShop();

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-20 space-y-1 rounded-md border border-line bg-surface p-2">
        <p className="px-3 pb-1 pt-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted">
          Le marché
        </p>

        {LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-11 items-center gap-3 rounded-sm px-3 text-sm font-medium transition-colors",
                active ? "nav-active" : "text-ink hover:bg-canvas",
              )}
            >
              <Icon
                name={link.icon}
                size={20}
                className={active ? "text-price" : "text-ink-soft"}
              />
              {link.label}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={openCart}
          className="flex h-11 w-full items-center gap-3 rounded-sm px-3 text-sm font-medium text-ink transition-colors hover:bg-canvas"
        >
          <Icon name="cart" size={20} className="text-ink-soft" />
          Panier
          {hydrated && cartCount > 0 && (
            <span className="tnum ml-auto rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-extrabold text-price">
              {cartCount}
            </span>
          )}
        </button>

        <p className="px-3 pb-1 pt-3 text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted">
          Votre espace
        </p>

        <div
          aria-disabled="true"
          className="flex h-11 items-center gap-3 rounded-sm px-3 text-sm font-medium text-muted"
        >
          <Icon name="user" size={20} className="text-muted" />
          Mon compte
          <span className="ml-auto rounded-sm bg-canvas px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">
            Bientôt
          </span>
        </div>

        <div className="mt-3 rounded-md bg-brand-soft p-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-price">
            <Icon name="store" size={16} />
            Vous avez quelque chose à vendre ?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
            La publication d&apos;annonces arrive avec les comptes vendeurs, à
            la prochaine étape du projet.
          </p>
        </div>
      </div>
    </aside>
  );
}
