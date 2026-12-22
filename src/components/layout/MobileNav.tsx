"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useShop } from "@/components/shop/ShopProvider";
import { cn } from "@/lib/cn";

const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/rayons", label: "Rayons", icon: "grid" },
  { href: "/favoris", label: "Favoris", icon: "heart" },
];

export function MobileNav() {
  const pathname = usePathname();
  const { cartCount, openCart, hydrated } = useShop();

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid grid-cols-4">
        {LINKS.slice(0, 2).map((link) => {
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
                "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
                active ? "text-price" : "text-muted",
              )}
            >
              <Icon name={link.icon} size={22} />
              {link.label}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={openCart}
          className="relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-muted"
        >
          <span className="relative">
            <Icon name="cart" size={22} />
            {hydrated && cartCount > 0 && (
              <span className="tnum absolute -right-2.5 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-extrabold text-ink">
                {cartCount}
              </span>
            )}
          </span>
          Panier
        </button>

        {LINKS.slice(2).map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
                active ? "text-price" : "text-muted",
              )}
            >
              <Icon name={link.icon} size={22} />
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
