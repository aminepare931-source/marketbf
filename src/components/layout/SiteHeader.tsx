"use client";

import Link from "next/link";
import { CITIES } from "@/lib/data/cities";
import { Icon } from "@/components/ui/Icon";
import { useShop } from "@/components/shop/ShopProvider";

export function SiteHeader() {
  const { city, setCity, cartCount, openCart, hydrated, toast } = useShop();

  return (
    <header className="sticky top-0 z-40 bg-nav text-white shadow-[0_2px_10px_rgb(0_0_0/0.22)]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-2 px-3 md:h-16 md:gap-4 md:px-5">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="marketBF, retour à l'accueil"
        >
          <span className="grid h-9 w-9 place-items-center rounded-sm bg-brand text-white">
            <Icon name="store" size={22} />
          </span>
          <span className="text-xl font-extrabold tracking-tight md:text-2xl">
            market<span className="text-brand">BF</span>
          </span>
        </Link>

        <label className="ml-1 hidden items-center gap-1.5 sm:flex">
          <Icon name="pin" size={16} className="text-white" />
          <span className="grid leading-tight">
            <span className="text-[10px] uppercase tracking-wide text-nav-muted">
              Votre ville
            </span>
            <select
              value={city}
              onChange={(event) => {
                setCity(event.target.value);
                toast(`Ville : ${event.target.value}`);
              }}
              aria-label="Choisir votre ville"
              className="cursor-pointer bg-transparent text-sm font-semibold text-white outline-none [&>option]:text-ink"
            >
              {CITIES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </span>
        </label>

        <div className="flex-1" />

        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Les comptes arrivent à la prochaine étape"
          className="hidden items-center gap-2 rounded-sm px-2 py-1 text-left text-sm md:flex"
        >
          <Icon name="user" size={20} />
          <span className="grid leading-tight">
            <span className="font-semibold">Mon compte</span>
            <span className="text-[10px] uppercase tracking-wide text-nav-muted">
              Bientôt
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Mon panier, ${hydrated ? cartCount : 0} article(s)`}
          className="relative grid h-11 w-11 place-items-center rounded-sm hover:bg-white/10"
        >
          <Icon name="cart" size={22} />
          {hydrated && cartCount > 0 && (
            <span className="tnum absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-extrabold text-ink">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
