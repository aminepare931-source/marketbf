"use client";

import { Icon } from "@/components/ui/Icon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useShop } from "@/components/shop/ShopProvider";
import { formatPrice } from "@/lib/format";
import { PRODUCTS, priceForQty } from "@/lib/data/products";

export function RightRail() {
  const { cart, cartCount, openCart, hydrated } = useShop();

  const lines = Object.entries(cart).flatMap(([key, qty]) => {
    const product = PRODUCTS.find((entry) => entry.id === Number(key));
    if (!product) return [];
    return [{ product, qty, total: priceForQty(product, qty) * qty }];
  });

  const total = lines.reduce((sum, line) => sum + line.total, 0);

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-20 space-y-3">
        <section
          aria-labelledby="rail-cart-title"
          className="rounded-md border border-line bg-surface p-4"
        >
          <div className="flex items-center justify-between">
            <h2
              id="rail-cart-title"
              className="text-base font-extrabold text-ink"
            >
              Mon panier
            </h2>
            {hydrated && cartCount > 0 && (
              <span className="tnum rounded-full bg-brand-soft px-2 py-0.5 text-xs font-extrabold text-price">
                {cartCount}
              </span>
            )}
          </div>

          {lines.length === 0 ? (
            <div className="mt-3 grid justify-items-center gap-2 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-price">
                <Icon name="cart" size={28} />
              </span>
              <p className="text-sm font-bold text-ink">
                Votre panier attend ses pépites
              </p>
              <p className="text-xs leading-relaxed text-muted">
                Ajoutez des articles qui vous plaisent et échangez avec les
                vendeurs.
              </p>
              <ButtonLink
                href="/rayons"
                variant="secondary"
                size="sm"
                className="mt-1 w-full"
              >
                Explorer le marché
              </ButtonLink>
            </div>
          ) : (
            <div className="mt-3 grid gap-3">
              <ul className="grid gap-2">
                {lines.slice(0, 3).map((line) => (
                  <li
                    key={line.product.id}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="line-clamp-1 text-ink-soft">
                      {line.qty} × {line.product.name}
                    </span>
                    <span className="tnum shrink-0 font-bold text-price">
                      {formatPrice(line.total)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-line pt-2 text-sm font-extrabold">
                <span>Total</span>
                <span className="tnum text-price">{formatPrice(total)}</span>
              </div>
              <Button size="sm" onClick={openCart} className="w-full">
                Voir le panier
              </Button>
            </div>
          )}

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
            <Icon name="shield" size={13} className="text-success" />
            Paiement à convenir avec le vendeur
          </p>
        </section>

        <section className="rounded-md border border-line bg-surface p-4">
          <h2 className="text-base font-extrabold text-ink">
            Comment ça marche
          </h2>
          <ol className="mt-3 grid gap-3">
            {[
              ["Cherchez", "Parcourez les rayons ou utilisez la recherche."],
              ["Discutez", "Échangez avec le vendeur pour confirmer les détails."],
              ["Recevez", "Convenez du paiement et de la livraison."],
            ].map(([title, text], index) => (
              <li key={title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-brand text-xs font-extrabold text-price"
                >
                  {index + 1}
                </span>
                <span className="text-xs leading-relaxed">
                  <b className="block text-sm text-ink">{title}</b>
                  <span className="text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </aside>
  );
}
